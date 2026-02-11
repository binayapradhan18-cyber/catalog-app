import { useEffect, useState } from 'react';
import {
    getItems,
    createItem,
    updateItem,
    deleteItem
} from '../services/itemApi';
import type { Item } from '../types/Item';
import ItemGrid from '../components/ItemGrid';
import ItemForm from '../components/ItemForm';

const containerStyle: React.CSSProperties = {
    padding: '0 20px',   // no top padding
};

const fabStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: '50%',
    backgroundColor: '#1976d2',
    color: '#fff',
    fontSize: 36,
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    lineHeight: 1
};


const CatalogPage = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [editingItem, setEditingItem] = useState<Item | null>(null);

    const loadItems = async () => {
        try {
            const res = await getItems();
            setItems(res.data);
        } catch (error) {
            console.error('Error loading items:', error);
        }
    };

    useEffect(() => {
        (async () => {
            await loadItems();
        })();
    }, []);

    const handleCreate = async (formData: FormData) => {
        await createItem(formData);
        await loadItems();
    };

    const handleUpdate = async (formData: FormData) => {
        if (!editingItem) return;
        await updateItem(editingItem._id, formData);
        await loadItems();
    };

    const handleDelete = async (id: string) => {
        await deleteItem(id);
        await loadItems();
    };

    const openEdit = (item: Item) => {
        setEditingItem(item);
        setShowForm(true);
    };

    const openAdd = () => {
        setEditingItem(null);
        setShowForm(true);
    };

    return (
        <div style={containerStyle}>
            <h2 style={{ marginTop: 0 }}>Catalog</h2>

            <ItemGrid
                items={items}
                onDelete={handleDelete}
                onEdit={openEdit}
            />

            {/* Floating Add Button */}
            <button style={fabStyle} onClick={openAdd}>
                <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
            </button>

            {/* Add/Edit Modal */}
            {showForm && (
                <ItemForm
                    initialData={editingItem}
                    onSubmit={editingItem ? handleUpdate : handleCreate}
                    onClose={() => {
                        setShowForm(false);
                        setEditingItem(null);
                    }}
                />
            )}
        </div>
    );
};

export default CatalogPage;