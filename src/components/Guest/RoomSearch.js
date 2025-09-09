import React, { useState } from 'react';
import './../../styles/components.css';

const RoomSearch = ({ onSelectRoom }) => {
  const [searchCriteria, setSearchCriteria] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    roomType: ''
  });
  
  const [availableRooms, setAvailableRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    try {
      // In a real app, this would be an API call to your backend
      const mockRooms = [
        { id: 1, type: 'Standard', price: 100, amenities: ['Wi-Fi', 'TV'], available: 5 },
        { id: 2, type: 'Deluxe', price: 150, amenities: ['Wi-Fi', 'TV', 'Mini Bar'], available: 3 },
        { id: 3, type: 'Suite', price: 250, amenities: ['Wi-Fi', 'TV', 'Mini Bar', 'Jacuzzi'], available: 2 }
      ];
      
      setAvailableRooms(mockRooms);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookRoom = (room) => {
    onSelectRoom(room);
  };

  return (
    <div className="room-search">
      <h2>Find Your Perfect Room</h2>
      <form onSubmit={handleSearch} className="search-form">
        <div className="form-group">
          <label>Check-in Date</label>
          <input 
            type="date" 
            value={searchCriteria.checkIn}
            onChange={(e) => setSearchCriteria({...searchCriteria, checkIn: e.target.value})}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Check-out Date</label>
          <input 
            type="date" 
            value={searchCriteria.checkOut}
            onChange={(e) => setSearchCriteria({...searchCriteria, checkOut: e.target.value})}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Number of Guests</label>
          <input 
            type="number" 
            min="1" 
            value={searchCriteria.guests}
            onChange={(e) => setSearchCriteria({...searchCriteria, guests: parseInt(e.target.value)})}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Room Type</label>
          <select 
            value={searchCriteria.roomType}
            onChange={(e) => setSearchCriteria({...searchCriteria, roomType: e.target.value})}
          >
            <option value="">Any</option>
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Suite">Suite</option>
          </select>
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search Rooms'}
        </button>
      </form>
      
      {availableRooms.length > 0 && (
        <div className="available-rooms">
          <h3>Available Rooms</h3>
          <div className="room-list">
            {availableRooms.map(room => (
              <div key={room.id} className="room-card">
                <h4>{room.type} Room</h4>
                <p>Price: ${room.price}/night</p>
                <p>Available: {room.available}</p>
                <ul>
                  {room.amenities.map((amenity, index) => (
                    <li key={index}>{amenity}</li>
                  ))}
                </ul>
                <button onClick={() => handleBookRoom(room)}>Book Now</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomSearch;