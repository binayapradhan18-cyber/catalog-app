import type { Item } from '../types/Item';
import ItemCard from './ItemCard';

interface Props {
    items: Item[];
    onDelete: (id: string) => void;
    onEdit: (item: Item) => void;
}

const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: 16
};

const ItemGrid = ({ items, onDelete, onEdit }: Props) => {
    return (
        <div style={gridStyle}>
            {items.map(item => (
                <ItemCard
                    key={item._id}
                    item={item}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
};

export default ItemGrid;
