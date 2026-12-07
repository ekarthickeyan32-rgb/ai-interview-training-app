const mongoose = require('mongoose');

// 1. User Schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  mobile: String,
  user_type: { type: String, enum: ['student', 'it', 'blue_collar'] },
  primary_language: String,
  country: String,
  created_at: { type: Date, default: Date.now }
});

// 2. Profile Deep Data
const ProfileSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  education: String,
  experience_years: Number,
  sector: String,
  job_role: String,
  target_countries: [String],
  target_company_type: { type: String, enum: ['Startup', 'MNC', 'Government'] },
  daily_interviews: { type: Number, default: 1 },
  automation_prefs: {
    auto_interview: { type: Boolean, default: true },
    auto_feedback: { type: Boolean, default: true },
    auto_mentor: { type: Boolean, default: false },
    auto_resume: { type: Boolean, default: false },
    email_notify: { type: Boolean, default: true },
    lock_resume: { type: Boolean, default: true }
  }
});

// 3. Interview Sessions with Scoring Formula
const InterviewSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  sector: String,
  role: String,
  country_id: String,
  company_type_id: String,
  interview_type: { type: String, enum: ['HR', 'Tech', 'Skill'] },
  scores: {
    communication: { type: Number, default: 0 },   // 10
    knowledge: { type: Number, default: 0 },       // 10
    confidence: { type: Number, default: 0 },      // 10
    problem_solving: { type: Number, default: 0 }, // 10
    behaviour: { type: Number, default: 0 }        // 10
  },
  final_score: Number, // Total / 50
  final_result: { type: String, enum: ['pass', 'fail', 'borderline'] },
  rejection_reason: String,
  improvement_summary: String,
  started_at: { type: Date, default: Date.now },
  ended_at: Date
});

// Scoring Formula Middleware (Based on 50 Marks)
InterviewSchema.pre('save', function(next) {
  if (this.scores) {
    this.final_score = this.scores.communication + 
                       this.scores.knowledge + 
                       this.scores.confidence + 
                       this.scores.problem_solving + 
                       this.scores.behaviour;

    if (this.final_score >= 40) this.final_result = 'pass';
    else if (this.final_score >= 32) this.final_result = 'borderline';
    else this.final_result = 'fail';
  }
  next();
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Profile = mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);
const Interview = mongoose.models.Interview || mongoose.model('Interview', InterviewSchema);

// 4. Resume Schema
const ResumeSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  template_id: String,
  country_target: String,
  job_role: String,
  resume_data: Object, // JSON storage
  ai_edit_used: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now }
});

// 5. Resume Versions
const ResumeVersionSchema = new mongoose.Schema({
  resume_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume' },
  version_no: Number,
  edited_by: { type: String, enum: ['user', 'ai'] },
  changes_summary: String,
  file_url: String,
  created_at: { type: Date, default: Date.now }
});

const Resume = mongoose.models.Resume || mongoose.model('Resume', ResumeSchema);
const ResumeVersion = mongoose.models.ResumeVersion || mongoose.model('ResumeVersion', ResumeVersionSchema);

// 6. Interview Insights
const InsightSchema = new mongoose.Schema({
  interview_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview' },
  detected_type: { type: String, enum: ['skill', 'trait'] },
  detected_value: String,
  already_in_resume: { type: Boolean, default: false },
  suggested_action: { type: String, enum: ['add', 'improve', 'ignore'] },
  created_at: { type: Date, default: Date.now }
});

// 7. Guided Resume Suggestions
const SuggestionSchema = new mongoose.Schema({
  resume_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume' },
  insight_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Insight' },
  suggestion_text: String,
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  created_at: { type: Date, default: Date.now }
});

const Insight = mongoose.models.Insight || mongoose.model('Insight', InsightSchema);
const Suggestion = mongoose.models.Suggestion || mongoose.model('Suggestion', SuggestionSchema);

// 8. Mentors Table
const MentorSchema = new mongoose.Schema({
  name: String,
  sector_expertise: { type: String, enum: ['student', 'it', 'blue_collar'] },
  country_expertise: [String],
  active_status: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now }
});

// 9. Mentor Reviews Layer
const MentorReviewSchema = new mongoose.Schema({
  interview_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview' },
  suggestion_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Suggestion' },
  mentor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Mentor' },
  status: { type: String, enum: ['approved', 'edited', 'rejected'], default: 'pending' },
  mentor_comment: String,
  reviewed_at: Date
});

const Mentor = mongoose.models.Mentor || mongoose.model('Mentor', MentorSchema);
const MentorReview = mongoose.models.MentorReview || mongoose.model('MentorReview', MentorReviewSchema);

// 10. Roadmap Schema
const RoadmapSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  days: [{
    day: Number,
    title: String,
    tasks: [String],
    isCompleted: { type: Boolean, default: false }
  }],
  created_at: { type: Date, default: Date.now }
});

const Roadmap = mongoose.models.Roadmap || mongoose.model('Roadmap', RoadmapSchema);

module.exports = { User, Profile, Interview, Resume, ResumeVersion, Insight, Suggestion, Mentor, MentorReview, Roadmap };
