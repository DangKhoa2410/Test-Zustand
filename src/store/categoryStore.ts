import { createWithEqualityFn } from 'zustand/traditional';
import { shallow } from 'zustand/shallow'; 
import type { TableRow } from '../interfaces/TableRow.interface';
import { fetchCategories } from '../scripts/categoryApi';

type CategoryState = {
  categories: TableRow[];
  selectedItem: TableRow | null;
  form: { name: string };
  editForm: { name: string };
  editingId: string | null;
  showModal: boolean;
  showEditModal: boolean;
  loading: boolean;
};

type CategoryActions = {
  fetchAll: () => Promise<void>;
  setSelectedItem: (item: TableRow | null) => void;
  setForm: (form: CategoryState['form']) => void;
  setEditForm: (form: CategoryState['editForm']) => void;
  setEditingId: (id: string | null) => void;
  setShowModal: (show: boolean) => void;
  setShowEditModal: (show: boolean) => void;
};

const initialState: CategoryState = {
  categories: [],
  selectedItem: null,
  form: { name: '' },
  editForm: { name: '' },
  editingId: null,
  showModal: false,
  showEditModal: false,
  loading: false,
};

export const useCategoryStore = createWithEqualityFn<CategoryState & CategoryActions>(
  (set) => ({
    ...initialState,
    setSelectedItem: (item) => set({ selectedItem: item }),
    setForm: (form) => set({ form }),
    setEditForm: (form) => set({ editForm: form }),
    setEditingId: (id) => set({ editingId: id }),
    setShowModal: (show) => set({ showModal: show }),
    setShowEditModal: (show) => set({ showEditModal: show }),
    fetchAll: async () => {
      set({ loading: true });
      try {
        const data = await fetchCategories();
        set({ categories: data });
      } catch (err) {
        console.error('❌ Lỗi fetch:', err);
      } finally {
        set({ loading: false });
      }
    },
  }),
  shallow 
);
