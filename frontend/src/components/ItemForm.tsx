import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import type { Item } from '../types/Item';

interface Props {
    initialData?: Item | null;        // For edit mode
    onSubmit: (formData: FormData) => Promise<void>;
    onClose: () => void;
}

const modalOverlay: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
};

const modalContent: React.CSSProperties = {
    background: '#fff',
    padding: 20,
    borderRadius: 8,
    width: 400
};

const ItemForm = ({ initialData, onSubmit, onClose }: Props) => {
    const [title, setTitle] = useState<string>(initialData?.title || '');
    const [description, setDescription] = useState<string>(initialData?.description || '');
    const [price, setPrice] = useState<number | ''>(initialData?.price || '');
    const [image, setImage] = useState<File | null>(null);

    // If editing, populate fields
    useEffect(() => {
        if (initialData) {
            (async () => {
                setTitle(initialData.title);
                setDescription(initialData.description || '');
                setPrice(initialData.price || '');
            })();
        }
    }, [initialData]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('price', price.toString());

        if (image) {
            formData.append('image', image);
        }

        await onSubmit(formData);
        onClose();
    };

    return (
        <div style={modalOverlay}>
            <div style={modalContent}>
                <h3>{initialData ? 'Edit Item' : 'Add Item'}</h3>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            required
                            style={{ width: '100%' }}
                        />
                    </div>

                    <div>
                        <label>Description</label>
                        <input
                            type="text"
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </div>

                    <div>
                        <label>Price</label>
                        <input
                            type="number"
                            value={price}
                            onChange={e => setPrice(Number(e.target.value))}
                            style={{ width: '100%' }}
                        />
                    </div>

                    <div>
                        <label>Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={e =>
                                setImage(
                                    e.target.files ? e.target.files[0] : null
                                )
                            }
                        />
                    </div>

                    <div style={{ marginTop: 15 }}>
                        <button type="submit">
                            {initialData ? 'Update' : 'Create'}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            style={{ marginLeft: 10 }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ItemForm;
