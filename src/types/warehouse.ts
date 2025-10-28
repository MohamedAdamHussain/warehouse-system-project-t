import Section from '../types/section';
type Warehouse = {
  id: number;
  الاسم: string;
  الموقع: string;
  "رقم الهاتف": string;
  created_at: Date['toLocaleDateString'];
  updated_at: Date['toLocaleDateString'];
  sections?: Section[] | null;
};
export default Warehouse;