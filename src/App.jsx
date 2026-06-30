import { useState } from "react";

// COMPONENT CON: Tự lo giao diện hiển thị THƯỜNG hoặc SỬA dựa trên prop isEditing
function ExpenseItem({ 
  item, 
  isEditing, 
  onEdit, 
  onCancel, 
  onSave, 
  onDelete,
  editingName,
  setEditingName,
  editingAmount,
  setEditingAmount
}) {
  // Nếu mục này đang được chọn sửa, hiển thị ô Input
  if (isEditing) {
    return (
      <div style={{ display: "flex", gap: "5px", marginBottom: "10px", alignItems: "center" }}>
        <input 
          value={editingName} 
          onChange={(e) => setEditingName(e.target.value)} 
          style={{ flex: 2, padding: "3px" }}
        />
        <input 
          type="number" 
          value={editingAmount} 
          onChange={(e) => setEditingAmount(e.target.value)} 
          style={{ flex: 1, padding: "3px" }}
        />
        <button onClick={() => onSave(item.id)} style={{ backgroundColor: "#4CAF50", color: "white" }}>Lưu</button>
        <button onClick={onCancel}>Hủy</button>
      </div>
    );
  }

  // Giao diện hiển thị thông thường
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", padding: "5px", borderBottom: "1px solid #eee" }}>
      <span>{item.name} <span style={{ fontSize: "0.85em", color: "gray" }}>[{item.category}]</span></span>
      <span style={{ color: "red" }}>-{item.amount.toLocaleString()}đ</span>
      <div>
        <button onClick={() => onEdit(item)} style={{ marginRight: "5px" }}>Sửa</button>
        <button onClick={onDelete}>Xóa</button>
      </div>
    </div>
  );
}

export default function App() {
  const [expense, setExpense] = useState([]);
  const [nameInput, setNameInput] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("An uong");
  const [filterCategory, setFilterCategory] = useState("All");

  // Các State phục vụ việc Sửa
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [editingAmount, setEditingAmount] = useState("");

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!nameInput || !amountInput) return;

    const newExpense = {
      id: Date.now(),
      name: nameInput,
      amount: Number(amountInput),
      category: categoryInput,
    };

    setExpense([...expense, newExpense]);
    setNameInput("");
    setAmountInput("");
  };

  // Kích hoạt chế độ sửa: Nạp dữ liệu cũ của item vào ô nhập tạm thời
  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditingName(item.name);
    setEditingAmount(item.amount);
  };

  // Hủy bỏ chế độ sửa
  const handleCancelEdit = () => {
    setEditingId(null);
  };

  // Lưu dữ liệu sau khi sửa
  const handleSaveEdit = (id) => {
    const updated = expense.map((item) =>
      item.id === id ? { ...item, name: editingName, amount: Number(editingAmount) } : item
    );
    setExpense(updated);
    setEditingId(null);
  };

  const handleDeleteExpense = (id) => {
    setExpense(expense.filter((item) => item.id !== id));
  };

  // Logic lọc và tính toán tự động
  const filteredExpenses = filterCategory === "All"
    ? expense 
    : expense.filter((item) => item.category === filterCategory);

  const total = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);
  const numberOfProduct = filteredExpenses.length;

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", fontFamily: "Arial", padding: "10px" }}>
      <h2>Ví chi tiêu</h2>

      {/* Form nhập liệu mới */}
      <form onSubmit={handleAddExpense} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Tên món..."
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          style={{ flex: 2 }}
        />
        <input
          type="number"
          placeholder="Số tiền..."
          value={amountInput}
          onChange={(e) => setAmountInput(e.target.value)}
          style={{ flex: 1 }}
        />
        <select value={categoryInput} onChange={(e) => setCategoryInput(e.target.value)}>
          <option value="An uong">An uống</option>
          <option value="Di lai">Đi lại</option>
          <option value="Giai tri">Giải trí</option>
        </select>
        <button type="submit">Thêm</button>
      </form>

      <hr />

      {/* Bộ lọc */}
      <div style={{ margin: "15px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <label><b>Lọc theo danh mục:</b></label>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="All">Tất cả</option>
          <option value="An uong">An uống</option>
          <option value="Di lai">Đi lại</option>
          <option value="Giai tri">Giải trí</option>
        </select>
      </div>

      {/* Thống kê */}
      <h3>
        Tổng cộng: <span style={{ color: "blue" }}>{total.toLocaleString()}đ</span>
        {total > 500000 && (
          <p style={{ color: "red", fontSize: "0.8em", margin: "5px 0" }}>Bạn đã chi tiêu quá nhiều!</p>
        )}
      </h3>
      <p style={{ color: "gray" }}>Số món đang hiển thị: {numberOfProduct} món</p>

      {/* Danh sách hiển thị duy nhất (Đã xử lý bộ lọc + sửa đổi) */}
      <div style={{ marginTop: "20px", borderTop: "1px dashed #ccc", paddingTop: "10px" }}>
        {filteredExpenses.length === 0 ? (
          <p style={{ color: "gray", textAlign: "center" }}>Không có chi tiêu nào!</p>
        ) : (
          filteredExpenses.map((item) => (
            <ExpenseItem
              key={item.id}
              item={item}
              isEditing={editingId === item.id}
              editingName={editingName}
              setEditingName={setEditingName}
              editingAmount={editingAmount}
              setEditingAmount={setEditingAmount}
              onEdit={handleEdit}
              onCancel={handleCancelEdit}
              onSave={handleSaveEdit}
              onDelete={() => handleDeleteExpense(item.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}