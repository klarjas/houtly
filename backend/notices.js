// Notices on the account page (🔔): posts that were removed from an account.
// Table: supabase/migrations/20261207160000_moderation.sql (moderation_actions).
const MAX_STRIKES = 3;
const MODERATION_REASONS = {
  fake: 'ព័ត៌មានក្លែងក្លាយ / បោកប្រាស់',
  banned: 'ទំនិញហាមឃាត់',
  image: 'រូបភាពមិនសមរម្យ',
  spam: 'ផុសស្ទួន / Spam',
  other: 'ផ្សេងៗ'
};
export function registerNoticeRoutes(app, { supabase, authenticate }) {
  const nowIso = () => new Date().toISOString();

  // The owner's side: notices about removed posts (🔔).
  app.get('/api/me/notices', authenticate, async (req, res) => {
    const { data, error } = await supabase.from('moderation_actions').select('id,batch_id,post_type,post_code,post_title,reason,note,strike,blocked,read_at,created_at').eq('user_id', req.user.id).order('created_at', { ascending: false }).limit(30);
    if (error) return res.json({ data: [], max_strikes: MAX_STRIKES });
    res.set('Cache-Control', 'no-store');
    res.json({ data: (data || []).map(n => ({ ...n, reason_label: MODERATION_REASONS[n.reason] || n.reason })), max_strikes: MAX_STRIKES });
  });
  app.post('/api/me/notices/read', authenticate, async (req, res) => {
    await supabase.from('moderation_actions').update({ read_at: nowIso() }).eq('user_id', req.user.id).is('read_at', null);
    res.json({ data: { read: true } });
  });
}

