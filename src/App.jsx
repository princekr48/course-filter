 import { useState } from 'react';
import { coursesData } from './coursesData';
import './App.css';

function App() {
  // States to keep track of search input and selected tag
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');

  const tags = ['All', 'Programming', 'Design', 'Marketing'];

  // Main Filtering Logic (Runs automatically on state change)
  const filteredCourses = coursesData.filter(course => {
    const matchesSearch = 
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.desc.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesTag = selectedTag === 'All' || course.tag === selectedTag;

    return matchesSearch && matchesTag;
  });

  return (
    <div className="container">
      <h1>Explore Our Courses</h1>

      {/* Search and Tag Controls */}
      <div className="filter-controls">
        <input
          type="text"
          placeholder="Search courses by title or description..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="tags-container">
          {tags.map((tag) => (
            <button
              key={tag}
              className={`tag-btn ${selectedTag === tag ? 'active' : ''}`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Display Grid */}
      <div className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course.id} className="course-card">
              <div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-desc">{course.desc}</p>
              </div>
              <span className="course-tag">{course.tag}</span>
            </div>
          ))
        ) : (
          <p className="no-results">No courses found matching your criteria.</p>
        )}
      </div>
    </div>
  );
}

export default App;