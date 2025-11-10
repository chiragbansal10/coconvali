import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import { products as allProducts } from '../data/mockData';

const FilterContainer = styled.div`
  padding: 2rem;
  text-align: center;
  max-width: 1300px;
  margin: 0 auto;
`;

const Title = styled.h2`
  font-size: 32px;
  margin-bottom: 1rem;
`;

const FilterButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  background: ${props => (props.active ? '#333' : '#f0f0f0')};
  color: ${props => (props.active ? 'white' : 'black')};
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background: #555;
    color: white;
  }
`;

/* Modal / Lightbox styles */
const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 1rem;
`;

const ModalContent = styled.div`
  background: #fff;
  max-width: 1000px;
  width: 100%;
  border-radius: 8px;
  overflow: auto;
  max-height: 85vh;
  padding: 1rem;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const ModalTitle = styled.h3`
  margin: 0;
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
`;

const ModalGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 0.75rem;
`;

const ModalImage = styled.img`
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: 4px;
  cursor: pointer;
  transition: transform 0.15s ease;
  &:hover {
    transform: scale(1.03);
  }
`;

const EmptyMessage = styled.p`
  padding: 1rem;
  text-align: center;
`;

const CategoryFilter = ({ onCategoryChange, selectedCategory }) => {
  // Filters used in UI — these can be changed to match site's categories
  const filters = ['All', 'Living Room', 'Dining Room', 'New Arrivals', 'Premium', 'Bestseller', 'Bathroom', 'Home Decor'];

  const [modalOpen, setModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);

  // Compute images for the active filter
  const modalItems = useMemo(() => {
    if (!activeFilter) return [];
    const key = activeFilter.toLowerCase();
    // 'All' shows all products
    if (key === 'all') return allProducts;

    // Match by category, collection, or subcategory
    return allProducts.filter((p) => {
      if (!p) return false;
      const cat = (p.category || '').toLowerCase();
      const coll = (p.collection || '').toLowerCase();
      const sub = (p.subcategory || '').toLowerCase();
      return cat.includes(key) || coll.includes(key) || sub.includes(key) || (p.name || '').toLowerCase().includes(key);
    });
  }, [activeFilter]);

  const handleClick = (filter) => {
    // notify parent (existing behavior)
    if (onCategoryChange) onCategoryChange(filter);
    // open modal to show images
    setActiveFilter(filter);
    setModalOpen(true);
  };

  return (
    <FilterContainer>
      <Title>Our selection</Title>
      <FilterButtons>
        {filters.map((filter) => (
          <FilterButton
            key={filter}
            active={selectedCategory === filter}
            onClick={() => handleClick(filter)}
          >
            {filter}
          </FilterButton>
        ))}
      </FilterButtons>

      {modalOpen && (
        <ModalOverlay onClick={() => setModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>{activeFilter || 'Selection'}</ModalTitle>
              <CloseButton onClick={() => setModalOpen(false)} aria-label="Close modal">✕</CloseButton>
            </ModalHeader>

            {modalItems && modalItems.length > 0 ? (
              <ModalGrid>
                {modalItems.map((item) => (
                  <div key={item.id}>
                    <ModalImage
                      src={item.image || '/assets/placeholder.png'}
                      alt={item.name || 'Product image'}
                      onClick={() => {
                        // If desired, navigate to product page. For now just close modal.
                        setModalOpen(false);
                      }}
                    />
                  </div>
                ))}
              </ModalGrid>
            ) : (
              <EmptyMessage>No images available for this selection.</EmptyMessage>
            )}
          </ModalContent>
        </ModalOverlay>
      )}
    </FilterContainer>
  );
};

export default CategoryFilter;