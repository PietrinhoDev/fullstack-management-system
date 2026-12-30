
type Column = {
    label: string;
};

type DataTableProps = {
    columns: Column[];
    emptyMessage: string;
};

export default function DataTable({
    columns,
    emptyMessage
}: DataTableProps) {
    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        {columns.map((column, index) => (
                            <th key={index}>{column.label}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td colSpan={columns.length} className="empty-state">
                            <div className="empty-icon">▤</div>
                            <strong>Nenhum registro encontrado</strong>
                            <span>{emptyMessage}</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
