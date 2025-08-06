type GenericForm = Record<string, string>;

export const handleInputChange = <T extends GenericForm>(
  field: keyof T,
  value: string,
  form: T,
  setForm: (form: T) => void
) => {
  setForm({ ...form, [field]: value });
};
