import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  IconButton, 
  Tooltip,
  CircularProgress,
  Alert
} from '@mui/material';
import { Edit as EditIcon, Check as CheckIcon, Close as CloseIcon } from '@mui/icons-material';
import axios from 'axios';

export default function EditableDeadline({ 
  deadline, 
  entityId, 
  entityType, // 'objective', 'task', or 'subtask'
  onUpdate,
  label = "Deadline",
  variant = "body2",
  color = "text.secondary",
  sx = {}
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(deadline || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEdit = () => {
    setIsEditing(true);
    setEditValue(deadline || '');
    setError('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditValue(deadline || '');
    setError('');
  };

  const handleSave = async () => {
    if (!editValue.trim()) {
      setError('Deadline cannot be empty');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const endpoint = `/api/${entityType}s/${entityId}/deadline`;
      const response = await axios.post(endpoint, {
        deadline: editValue
      });

      if (response.data.success) {
        setIsEditing(false);
        if (onUpdate) {
          onUpdate(editValue);
        }
      } else {
        setError(response.data.error || 'Failed to update deadline');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update deadline');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSave();
    } else if (event.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ...sx }}>
        <TextField
          type="date"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyPress}
          size="small"
          variant="outlined"
          sx={{ minWidth: 150 }}
          autoFocus
          disabled={loading}
        />
        <Tooltip title="Save">
          <IconButton 
            size="small" 
            onClick={handleSave}
            disabled={loading}
            color="primary"
          >
            {loading ? <CircularProgress size={16} /> : <CheckIcon />}
          </IconButton>
        </Tooltip>
        <Tooltip title="Cancel">
          <IconButton 
            size="small" 
            onClick={handleCancel}
            disabled={loading}
            color="error"
          >
            <CloseIcon />
          </IconButton>
        </Tooltip>
        {error && (
          <Alert severity="error" sx={{ mt: 1, fontSize: '0.75rem' }}>
            {error}
          </Alert>
        )}
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ...sx }}>
      <Typography variant={variant} color={color}>
        {label}: {deadline || 'N/A'}
      </Typography>
      <Tooltip title="Edit deadline">
        <IconButton 
          size="small" 
          onClick={handleEdit}
          sx={{ opacity: 0.7, '&:hover': { opacity: 1 } }}
        >
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
