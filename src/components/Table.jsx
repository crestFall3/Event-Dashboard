export default function Table({ columns, data, renderRow, className = "table" }) {
  return (
    <table className={className}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((item) => renderRow(item))}
      </tbody>
    </table>
  );
}
