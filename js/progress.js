const KEY = "sh-progress";
const DEFAULT = {
  questionsAttempted: 0,
  correct: 0,
  incorrect: 0,
  streak: 0,
  lastStudyDate: null,
  recentTopics: [],
  incorrectIds: [],
  subjectStats: {},
  topicStats: {},
  history: []
};

export const Progress = {
  get() {
    try { return { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
    catch { return { ...DEFAULT }; }
  },
  save(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
  },
  recordTopicView(topicId) {
    const p = this.get();
    p.recentTopics = [topicId, ...(p.recentTopics || []).filter(t => t !== topicId)].slice(0, 8);
    this.updateStreak(p);
    this.save(p);
  },
  recordAnswer(isCorrect, questionId, category, topic) {
    const p = this.get();
    p.questionsAttempted = (p.questionsAttempted || 0) + 1;
    if (isCorrect) {
      p.correct = (p.correct || 0) + 1;
      p.incorrectIds = (p.incorrectIds || []).filter(id => id !== questionId);
    } else {
      p.incorrect = (p.incorrect || 0) + 1;
      if (questionId && !(p.incorrectIds || []).includes(questionId)) {
        p.incorrectIds.push(questionId);
      }
    }
    if (category) {
      const s = p.subjectStats[category] || { attempted: 0, correct: 0 };
      s.attempted++;
      if (isCorrect) s.correct++;
      p.subjectStats[category] = s;
    }
    if (topic) {
      const t = p.topicStats[topic] || { attempted: 0, correct: 0 };
      t.attempted++;
      if (isCorrect) t.correct++;
      p.topicStats[topic] = t;
    }
    p.history = [{ ts: Date.now(), questionId, category, topic, correct: isCorrect }, ...(p.history || [])].slice(0, 50);
    this.updateStreak(p);
    this.save(p);
  },
  reset() { this.save({ ...DEFAULT }); },
  updateStreak(p) {
    const today = new Date().toISOString().slice(0, 10);
    if (p.lastStudyDate === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    p.streak = p.lastStudyDate === yesterday ? (p.streak || 0) + 1 : 1;
    p.lastStudyDate = today;
  }
};
