export default function AddUser() {
  return (
    <>
      <h1>Add User</h1>

      <form className="form">
        <input placeholder="Name" />
        <input placeholder="Email" />
        <select>
          <option>Admin</option>
          <option>Agent</option>
        </select>

        <div>
          <button className="btn">Save</button>
          <button className="btn danger">Cancel</button>
        </div>
      </form>
    </>
  );
}
