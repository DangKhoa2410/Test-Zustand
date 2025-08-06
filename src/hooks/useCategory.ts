import { useCategoryStore } from '../store/categoryStore';

export const useCategoryList = () =>
  useCategoryStore((state) => ({
    categories: state.categories,
    fetchAll: state.fetchAll,
    loading: state.loading,
  }));

export const useCategoryModal = () =>
  useCategoryStore((state) => ({
    showModal: state.showModal,
    setShowModal: state.setShowModal,
    showEditModal: state.showEditModal,
    setShowEditModal: state.setShowEditModal,
  }));

export const useCategoryForm = () =>
  useCategoryStore((state) => ({
    form: state.form,
    setForm: state.setForm,
    editForm: state.editForm,
    setEditForm: state.setEditForm,
    editingId: state.editingId,
    setEditingId: state.setEditingId,
  }));

export const useSelectedCategory = () =>
  useCategoryStore((state) => ({
    selectedItem: state.selectedItem,
    setSelectedItem: state.setSelectedItem,
  }));
