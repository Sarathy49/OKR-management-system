import React, { useState, useEffect } from 'react';
import { Typography, Paper, Button, CircularProgress, Stack, Box } from '@mui/material';
import axios from 'axios';

export default function RemindersPanel({ onNavigateToTask }) {
  const [loading, setLoading] = useState(false);
  const [reminders, setReminders] = useState([]);
  const [error, setError] = useState('');

  const categorizeReminders = (reminders) => {
    const categories = {
      overdue: [],
      dueToday: [],
      dueTomorrow: [],
      dueSoon: []
    };

    reminders.forEach(rem => {
      const deadline = new Date(rem.deadline);
      const today = new Date();
      const daysUntil = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
      
      if (daysUntil < 0) {
        categories.overdue.push({ ...rem, daysUntil, urgencyLevel: 'overdue' });
      } else if (daysUntil === 0) {
        categories.dueToday.push({ ...rem, daysUntil, urgencyLevel: 'dueToday' });
      } else if (daysUntil === 1) {
        categories.dueTomorrow.push({ ...rem, daysUntil, urgencyLevel: 'dueTomorrow' });
      } else if (daysUntil <= 7) {
        categories.dueSoon.push({ ...rem, daysUntil, urgencyLevel: 'dueSoon' });
      }
    });

    return categories;
  };

  const fetchReminders = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/reminders/check/');
      setReminders(res.data.reminders || []);
      
      // Also fetch urgent items for better visibility
      try {
        const urgentRes = await axios.get('/api/dashboard/urgent-items');
        if (urgentRes.data.success) {
          const urgent = urgentRes.data.urgent_items;
          console.log('Urgent items:', urgent);
        }
      } catch (urgentError) {
        console.log('Could not fetch urgent items:', urgentError);
      }
    } catch (e) {
      setError('Failed to fetch reminders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  const renderReminderCard = (rem, idx) => {
    const getUrgencyStyles = (urgencyLevel, daysUntil) => {
      switch (urgencyLevel) {
        case 'overdue':
          return {
            color: '#d32f2f',
            background: '#ffebee',
            border: '2px solid #d32f2f',
            text: `OVERDUE ${Math.abs(daysUntil)} days`
          };
        case 'dueToday':
          return {
            color: '#d32f2f',
            background: '#ffcdd2',
            border: '1px solid #d32f2f',
            text: 'DUE TODAY'
          };
        case 'dueTomorrow':
          return {
            color: '#d32f2f',
            background: '#ffcdd2',
            border: '1px solid #d32f2f',
            text: 'DUE TOMORROW'
          };
        case 'dueSoon':
          return {
            color: '#f57c00',
            background: '#fff3e0',
            border: '1px solid #f57c00',
            text: `DUE IN ${daysUntil} DAYS`
          };
        default:
          return {
            color: '#f57c00',
            background: '#fffde7',
            border: '1px solid #ddd',
            text: 'Due Soon'
          };
      }
    };

    const styles = getUrgencyStyles(rem.urgencyLevel, rem.daysUntil);

    return (
      <Paper 
        key={idx} 
        sx={{ 
          p: 2, 
          background: styles.background,
          border: styles.border,
          cursor: 'pointer',
          mb: 1,
          '&:hover': {
            boxShadow: 3,
            transform: 'translateY(-1px)',
            transition: 'all 0.2s ease-in-out'
          }
        }}
        onClick={() => {
          if (onNavigateToTask && rem.objective_id) {
            onNavigateToTask(rem.objective_id);
          }
        }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: styles.color }}>
          ⚡ {rem.type === 'subtask' ? 'Subtask' : 'Task'}: {rem.name}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          <strong>Deadline:</strong> {rem.deadline}
        </Typography>
        <Typography variant="body2" sx={{ color: styles.color, fontWeight: 'bold' }}>
          Status: {styles.text}
        </Typography>
        {rem.objective && (
          <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#666' }}>
            From: {rem.objective}
          </Typography>
        )}
        <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#2564cf', fontStyle: 'italic' }}>
          Click to view details
        </Typography>
      </Paper>
    );
  };

  const renderCategorySection = (title, items, icon, color) => {
    if (items.length === 0) return null;

    return (
      <Box sx={{ mb: 3 }}>
        <Typography 
          variant="h6" 
          sx={{ 
            color: color, 
            mb: 2, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1,
            fontWeight: 'bold'
          }}
        >
          {icon} {title} ({items.length})
        </Typography>
        {items.map((rem, idx) => renderReminderCard(rem, idx))}
      </Box>
    );
  };

  const categorizedReminders = categorizeReminders(reminders);

  return (
    <Paper sx={{ p: 3, mb: 4, maxWidth: 800 }} elevation={3}>
      <Typography variant="h6" gutterBottom>
        Reminders & Notifications
      </Typography>
      <Stack spacing={2}>
        <Button variant="contained" onClick={fetchReminders} disabled={loading}>
          {loading ? <CircularProgress size={20} /> : 'Check for Reminders'}
        </Button>
        
        {reminders.length === 0 && !loading && (
          <Typography sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
            No reminders at this time.
          </Typography>
        )}

        {reminders.length > 0 && (
          <Box>
            {/* First Row: Overdue and Due Today */}
            <Box sx={{ display: 'flex', gap: 3, mb: 3, flexWrap: 'wrap' }}>
              <Box sx={{ flex: 1, minWidth: 300 }}>
                {renderCategorySection(
                  '🚨 Overdue Items',
                  categorizedReminders.overdue,
                  '🚨',
                  '#d32f2f'
                )}
              </Box>
              <Box sx={{ flex: 1, minWidth: 300 }}>
                {renderCategorySection(
                  '⚠️ Due Today',
                  categorizedReminders.dueToday,
                  '⚠️',
                  '#d32f2f'
                )}
              </Box>
            </Box>
            
            {/* Second Row: Due Tomorrow and Due Soon */}
            <Box sx={{ display: 'flex', gap: 3, mb: 3, flexWrap: 'wrap' }}>
              <Box sx={{ flex: 1, minWidth: 300 }}>
                {renderCategorySection(
                  '⏰ Due Tomorrow',
                  categorizedReminders.dueTomorrow,
                  '⏰',
                  '#f57c00'
                )}
              </Box>
              <Box sx={{ flex: 1, minWidth: 300 }}>
                {renderCategorySection(
                  '📅 Due Soon (Next 7 Days)',
                  categorizedReminders.dueSoon,
                  '📅',
                  '#f57c00'
                )}
              </Box>
            </Box>
          </Box>
        )}
        
        {error && <Typography color="error">{error}</Typography>}
      </Stack>
    </Paper>
  );
} 