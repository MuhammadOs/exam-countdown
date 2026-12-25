// One row of the "exams" table (supabase/schema.sql)
export type Exam = {
  id: string;
  user_id: string;
  subject: string;
  exam_at: string; // ISO timestamp (timestamptz)
  created_at: string;
};
