# Course Enrollment System Setup Guide

## Overview

This guide will help you set up the course enrollment system for Career Canvas Crew. The system allows students to enroll in courses through a web form, with data stored in Supabase.

## Prerequisites

- Supabase account and project
- Node.js and npm/yarn installed
- Basic knowledge of SQL and database management

## Database Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note down your project URL and anon key

### 2. Set Environment Variables

Create a `.env.local` file in your project root:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Run Database Schema

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `database-schema.sql`
4. Run the SQL script

### 4. Verify Table Creation

Check that the following tables were created:

- `courses` - stores course information
- `course_apply` - stores enrollment applications

## Features Implemented

### Form Validation

- Real-time field validation
- Email format validation
- Required field checking
- Phone number length validation

### Database Operations

- Duplicate enrollment prevention
- Comprehensive error handling
- Data sanitization and validation
- Enrollment status tracking

### User Experience

- Loading states during submission
- Success/error messages
- Form reset after successful enrollment
- Responsive design

## Database Schema Details

### course_apply Table

- `id`: Unique identifier (UUID)
- `student_name`: Student's full name
- `email`: Student's email address
- `phone`: Student's phone number
- `course_id`: Reference to the course
- `course_title`: Course title (for easy reference)
- `enrollment_date`: When the enrollment was submitted
- `status`: Enrollment status (pending/approved/rejected/completed)
- `created_at`: Record creation timestamp
- `updated_at`: Last update timestamp

### courses Table

- `id`: Unique identifier (UUID)
- `title`: Course title
- `category`: Course category
- `instructor`: Course instructor name
- `duration`: Course duration
- `level`: Difficulty level (Beginner/Intermediate/Advanced)
- `rating`: Course rating (0.0-5.0)
- `students`: Number of enrolled students
- `price`: Course price
- `description`: Course description
- `skills`: Array of skills covered
- `image`: Course image URL

## Testing the System

### 1. Test Form Validation

- Try submitting with empty fields
- Test invalid email formats
- Test short phone numbers
- Verify error messages appear

### 2. Test Database Operations

- Submit a valid enrollment
- Try to enroll the same email in the same course twice
- Check the database for new records

### 3. Test Error Handling

- Temporarily break the database connection
- Test with invalid course data
- Verify error messages are user-friendly

## Troubleshooting

### Common Issues

#### "Table not found" Error

- Ensure you've run the database schema
- Check table names match exactly
- Verify Supabase connection

#### "Unique constraint violation" Error

- This means the user is already enrolled
- The system prevents duplicate enrollments

#### Form not submitting

- Check browser console for errors
- Verify all required fields are filled
- Check network tab for failed requests

### Debug Mode

Enable console logging by checking the browser console for:

- Form validation errors
- Database operation logs
- Error details

## Security Considerations

### Data Validation

- All input is validated on both client and server
- SQL injection prevention through Supabase client
- XSS protection through React's built-in escaping

### Access Control

- Use Row Level Security (RLS) in Supabase
- Implement proper authentication if needed
- Consider rate limiting for enrollment submissions

## Future Enhancements

### Potential Improvements

- Email confirmation system
- Payment integration
- Course progress tracking
- Student dashboard
- Admin panel for managing enrollments
- Course completion certificates

### Performance Optimizations

- Implement pagination for large course lists
- Add caching for course data
- Optimize database queries
- Add search indexing

## Support

If you encounter issues:

1. Check the browser console for error messages
2. Verify your Supabase configuration
3. Check the database schema matches exactly
4. Ensure all environment variables are set correctly

## API Endpoints Used

The system uses the following Supabase operations:

- `supabase.from("courses").select("*")` - Fetch all courses
- `supabase.from("course_apply").insert([data])` - Create enrollment
- `supabase.from("course_apply").select("id").eq().eq().single()` - Check existing enrollment
