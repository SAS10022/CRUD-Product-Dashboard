function CategorySelect({
  name,
  label,
  value,
  onChange,
  emptyValue,
  emptyLabel,
  categories = [],
}) {
  return (
    <select name={name} aria-label={label} value={value} onChange={onChange}>
      <option value={emptyValue}>{emptyLabel}</option>
      {categories.map((categoryName) => (
        <option key={categoryName} value={categoryName}>
          {categoryName}
        </option>
      ))}
      {value && value !== emptyValue && !categories.includes(value) && (
        <option value={value}>{value}</option>
      )}
    </select>
  );
}

export default CategorySelect;
