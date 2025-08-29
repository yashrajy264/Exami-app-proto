import { supabase, TABLES } from './supabase';

// Get all exams for the current user
export const getExams = async (userId) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.EXAMS)
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: true });

    if (error) {
      console.error('Error fetching exams:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching exams:', error);
    return [];
  }
};

// Search exams with filters
export const searchExams = async (userId, query, filters = {}) => {
  try {
    let queryBuilder = supabase
      .from(TABLES.EXAMS)
      .select('*')
      .eq('user_id', userId);

    // Add text search
    if (query) {
      queryBuilder = queryBuilder.or(`title.ilike.%${query}%,description.ilike.%${query}%`);
    }

    // Add filters
    if (filters.type) {
      queryBuilder = queryBuilder.eq('type', filters.type);
    }

    if (filters.location) {
      queryBuilder = queryBuilder.eq('location', filters.location);
    }

    if (filters.dateRange) {
      if (filters.dateRange.start) {
        queryBuilder = queryBuilder.gte('date', filters.dateRange.start);
      }
      if (filters.dateRange.end) {
        queryBuilder = queryBuilder.lte('date', filters.dateRange.end);
      }
    }

    const { data, error } = await queryBuilder.order('date', { ascending: true });

    if (error) {
      console.error('Error searching exams:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error searching exams:', error);
    return [];
  }
};

// Get exam by ID
export const getExamById = async (examId) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.EXAMS)
      .select('*')
      .eq('id', examId)
      .single();

    if (error) {
      console.error('Error fetching exam:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error fetching exam:', error);
    return null;
  }
};

// Get upcoming exams
export const getUpcomingExams = async (userId, limit = 5) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    const { data, error } = await supabase
      .from(TABLES.EXAMS)
      .select('*')
      .eq('user_id', userId)
      .gte('date', today)
      .order('date', { ascending: true })
      .limit(limit);

    if (error) {
      console.error('Error fetching upcoming exams:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching upcoming exams:', error);
    return [];
  }
};

// Create new exam
export const createExam = async (examData) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.EXAMS)
      .insert([{
        ...examData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single();

    if (error) {
      console.error('Error creating exam:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error creating exam:', error);
    return { success: false, error: 'Failed to create exam' };
  }
};

// Update exam
export const updateExam = async (examId, updates) => {
  try {
    const { data, error } = await supabase
      .from(TABLES.EXAMS)
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', examId)
      .select()
      .single();

    if (error) {
      console.error('Error updating exam:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error updating exam:', error);
    return { success: false, error: 'Failed to update exam' };
  }
};

// Delete exam
export const deleteExam = async (examId) => {
  try {
    const { error } = await supabase
      .from(TABLES.EXAMS)
      .delete()
      .eq('id', examId);

    if (error) {
      console.error('Error deleting exam:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Error deleting exam:', error);
    return { success: false, error: 'Failed to delete exam' };
  }
};