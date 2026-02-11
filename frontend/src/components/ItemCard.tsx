import type { Item } from '../types/Item';

interface Props {
    item: Item;
    onDelete: (id: string) => void;
    onEdit: (item: Item) => void;
}

const cardStyle: React.CSSProperties = {
    border: '1px solid #ddd',
    borderRadius: 8,
    padding: 12
};

const buttonGroup: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: 10
};

const ItemCard = ({ item, onDelete, onEdit }: Props) => {
    return (
        <div style={cardStyle}>
            <img
                src={item.imageUrl}
                alt={item.title}
                style={{
                    width: '100%',
                    height: 150,
                    objectFit: 'cover',
                    borderRadius: 4
                }}
            />

            <h4>{item.title}</h4>
            <p>₹ {item.price}</p>

            <div style={buttonGroup}>
                <button onClick={() => onEdit(item)}>
                    Edit
                </button>

                <button
                    onClick={() => onDelete(item._id)}
                    style={{ backgroundColor: '#e53935', color: '#fff' }}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default ItemCard;
