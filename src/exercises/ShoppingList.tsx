import { useState } from "react";

type Item = {
    id: number;
    name: string;
    quantity: number;
    bought: boolean;
};

type ShoppingItemProps = {
    item: Item;
    onIncrease: (id: number) => void;
    onDecrease: (id: number) => void;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
};


function ShoppingItem({ item, onIncrease, onDecrease, onToggle, onDelete }: ShoppingItemProps) {
    return (
        <li className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3">
            <input
                type="checkbox"
                checked={item.bought}
                onChange={() => onToggle(item.id)}
                className="h-4 w-4 accent-indigo-600"
            />
            <span className={`flex-1 text-left ${item.bought ? "text-gray-400 line-through" : "text-gray-800"}`}>
                {item.name}
            </span>
            <button
                type="button"
                onClick={() => onDecrease(item.id)}
                className="h-8 w-8 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
            >
                -
            </button>
            <span className="w-6 text-center font-medium">{item.quantity}</span>
            <button
                type="button"
                onClick={() => onIncrease(item.id)}
                className="h-8 w-8 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
            >
                +
            </button>
            <button
                type="button"
                onClick={() => onDelete(item.id)}
                className="rounded-md border border-red-300 px-2 py-1 text-sm text-red-600 hover:bg-red-50"
            >
                Delete
            </button>
        </li>
    );
}

function ShoppingList() {
    const [items, setItems] = useState([
        { id: 1, name: "Milk", quantity: 2, bought: false },
    ]);
    const [newName, setNewName] = useState("");

    const handleAdd = () => {
        const name = newName.trim();
        if (name === "") return; 

        
        const newId = items.length > 0 ? items[items.length - 1].id + 1 : 1;
        const newItem = { id: newId, name, quantity: 1, bought: false };
        setItems([...items, newItem]);
        setNewName("");
    };

    const handleIncrease = (id: number) => {
        setItems(items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)));
    };

    const handleDecrease = (id: number) => {
        setItems(items.map((i) => (i.id === id ? { ...i, quantity: Math.max(i.quantity - 1, 1) } : i)));
    };

    const handleToggle = (id: number) => {
        setItems(items.map((i) => (i.id === id ? { ...i, bought: !i.bought } : i)));
    };

    const handleDelete = (id: number) => {
        setItems(items.filter((i) => i.id !== id));
    };


    const totalItems = items.length;
    const boughtItems = items.filter((i) => i.bought).length;

    return (
        <div className="w-full max-w-md rounded-xl bg-gray-50 p-6 shadow-md">
            <h1 className="mb-4 text-center text-2xl font-bold text-gray-800">Shopping List</h1>

            <div className="mb-4 flex gap-2">
                <input
                    type="text"
                    placeholder="Item name"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                    type="button"
                    onClick={handleAdd}
                    className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                >
                    Add
                </button>
            </div>

            {items.length === 0 ? (
                <p className="py-4 text-center text-gray-500">Your list is empty</p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {items.map((item) => (
                        <ShoppingItem
                            key={item.id}
                            item={item}
                            onIncrease={handleIncrease}
                            onDecrease={handleDecrease}
                            onToggle={handleToggle}
                            onDelete={handleDelete}
                        />
                    ))}
                </ul>
            )}

            <p className="mt-4 text-center text-sm text-gray-600">
                {totalItems} items, {boughtItems} bought
            </p>
        </div>
    );
}

export default ShoppingList;
