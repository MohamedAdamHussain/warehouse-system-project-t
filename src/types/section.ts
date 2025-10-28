type Section = {
  id: number;
  name: string;
  type?: string;
  description: string;
  warehouse_id: number;
  parent_id?: number | null;
  order?: number;
  is_active?: number;
  created_at?: Date['toLocaleDateString'];
  updated_at?: Date['toLocaleDateString'];
}
export default Section;