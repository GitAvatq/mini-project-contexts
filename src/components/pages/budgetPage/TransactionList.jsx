import React from "react";
import { BsTrash2 } from "react-icons/bs";
import { useBudget } from "../../context/BudgetContext";

const TransactionList = () => {
  const { transactions, deleteTransaction } = useBudget();
  console.log(transactions);

  const handleDelete = (id) => {
    deleteTransaction(id);
  };

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                Date
              </th>
              <th className="px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                Description
              </th>
              <th className="px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                Category
              </th>
              <th className="px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                Amount
              </th>
              <th className="px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {transactions.map((el) => (
              <tr className="hover:bg-gray-50" key={el.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  {new Date(el.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {el.description}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap`}>{el.category}</td>
                <td
                  className={`px-6 py-4 whitespace-nowrap ${
                    el.type === "income" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {el.type === "income" ? "+" : "-"}
                  {Number(el.amount).toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => handleDelete(el.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <BsTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
