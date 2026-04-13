// TODO: implement transaction table
export default function TransactionTable() {
  return (
    <table className="min-w-full">
      <thead>
        <tr>
          <th>ID</th>
          <th>Amount</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td colSpan={3}>No transactions found</td>
        </tr>
      </tbody>
    </table>
  );
}
