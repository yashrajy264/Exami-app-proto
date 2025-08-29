import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { Searchbar, Card, Title, Paragraph, Chip, ActivityIndicator, Text } from 'react-native-paper';

// Mock data service
import { searchExams } from '../services/ExamService';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    type: null,
    date: null,
  });
  
  const examTypes = ['All', 'Final', 'Midterm', 'Quiz', 'Assignment'];
  
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setResults([]);
      return;
    }
    
    const delayDebounceFn = setTimeout(() => {
      performSearch();
    }, 500);
    
    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, filters]);
  
  const performSearch = async () => {
    setLoading(true);
    try {
      // In a real app, this would be an API call
      const data = await searchExams(searchQuery, filters);
      setResults(data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const onChangeSearch = query => setSearchQuery(query);
  
  const toggleFilter = (type) => {
    if (type === 'All') {
      setFilters({ ...filters, type: null });
    } else if (filters.type === type) {
      setFilters({ ...filters, type: null });
    } else {
      setFilters({ ...filters, type });
    }
  };
  
  const renderExamItem = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <Title>{item.title}</Title>
          <Chip mode="outlined" style={styles.typeChip}>{item.type}</Chip>
        </View>
        <Paragraph>Date: {item.date}</Paragraph>
        <Paragraph>Registration Deadline: {item.deadline}</Paragraph>
        {item.location && <Paragraph>Location: {item.location}</Paragraph>}
      </Card.Content>
      <Card.Actions>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>View Details</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.applyButton]}>
          <Text style={styles.applyText}>Apply</Text>
        </TouchableOpacity>
      </Card.Actions>
    </Card>
  );
  
  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search exams, courses, or keywords"
        onChangeText={onChangeSearch}
        value={searchQuery}
        style={styles.searchBar}
      />
      
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {examTypes.map((type) => (
            <Chip 
              key={type} 
              selected={filters.type === type || (type === 'All' && !filters.type)}
              onPress={() => toggleFilter(type)}
              style={styles.filterChip}
              selectedColor="#6200EE"
            >
              {type}
            </Chip>
          ))}
        </ScrollView>
      </View>
      
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6200EE" />
        </View>
      ) : results.length > 0 ? (
        <FlatList
          data={results}
          renderItem={renderExamItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
      ) : searchQuery.trim() !== '' ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No results found for "{searchQuery}"</Text>
          <Text style={styles.emptySubtext}>Try different keywords or filters</Text>
        </View>
      ) : (
        <View style={styles.initialContainer}>
          <Text style={styles.initialText}>Search for exams, courses, or keywords</Text>
          <Text style={styles.initialSubtext}>Results will appear here</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchBar: {
    margin: 16,
    elevation: 4,
    borderRadius: 8,
  },
  filtersContainer: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  filterChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  listContent: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    borderRadius: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeChip: {
    height: 24,
  },
  actionButton: {
    padding: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  actionText: {
    color: '#6200EE',
  },
  applyButton: {
    backgroundColor: '#6200EE',
    paddingHorizontal: 16,
  },
  applyText: {
    color: 'white',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    marginBottom: 8,
  },
  emptySubtext: {
    color: '#666',
  },
  initialContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  initialText: {
    fontSize: 18,
    marginBottom: 8,
  },
  initialSubtext: {
    color: '#666',
  },
});

export default SearchScreen;