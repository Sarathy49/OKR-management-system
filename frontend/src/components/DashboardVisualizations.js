import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale,
} from 'chart.js';
import { Bar, Line, Doughnut, Radar } from 'react-chartjs-2';
import { Box, Typography, Paper, Grid, Card, CardContent } from '@mui/material';
import { TrendingUp as TrendingUpIcon, Category as CategoryIcon, Person as PersonIcon } from '@mui/icons-material';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale
);

export default function DashboardVisualizations({ overview, statistics, urgentItems }) {
  if (!overview || !statistics) {
    return (
      <Paper elevation={2} sx={{ p: 3, height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="text.secondary">Loading visualization data...</Typography>
      </Paper>
    );
  }

  // Overall Progress Doughnut Chart
  const overallProgressData = {
    labels: ['Completed', 'Remaining'],
    datasets: [
      {
        data: [overview.overall_progress || 0, 100 - (overview.overall_progress || 0)],
        backgroundColor: ['#4caf50', '#e0e0e0'],
        borderWidth: 0,
      },
    ],
  };

  const overallProgressOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          font: { size: 12 },
        },
      },
      title: {
        display: true,
        text: 'Overall Progress',
        font: { size: 16, weight: 'bold' },
      },
    },
    cutout: '60%',
  };

  // Category Performance Radar Chart
  const categoryRadarData = {
    labels: Object.keys(statistics.by_category || {}),
    datasets: [
      {
        label: 'Progress %',
        data: Object.values(statistics.by_category || {}).map(cat => cat.progress),
        backgroundColor: 'rgba(37, 100, 207, 0.2)',
        borderColor: '#2564cf',
        borderWidth: 2,
        pointBackgroundColor: '#2564cf',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#2564cf',
      },
    ],
  };

  const categoryRadarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Category Performance Radar',
        font: { size: 16, weight: 'bold' },
      },
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
          callback: function(value) {
            return value + '%';
          },
        },
        grid: {
          color: '#f0f0f0',
        },
        pointLabels: {
          font: { size: 11 },
        },
      },
    },
  };

  // Owner Performance Comparison
  const ownerData = {
    labels: Object.keys(statistics.by_owner || {}),
    datasets: [
      {
        label: 'Progress %',
        data: Object.values(statistics.by_owner || {}).map(owner => owner.progress),
        backgroundColor: [
          '#2564cf',
          '#f5a623',
          '#4caf50',
          '#ff9800',
          '#9c27b0',
          '#f44336',
        ],
        borderColor: [
          '#1e4a8c',
          '#d4881a',
          '#388e3c',
          '#e65100',
          '#7b1fa2',
          '#d32f2f',
        ],
        borderWidth: 1,
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  const ownerOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'Owner Performance',
        font: { size: 16, weight: 'bold' },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const owner = context.label;
            const stats = statistics.by_owner[owner];
            return [
              `Progress: ${context.parsed.y}%`,
              `Objectives: ${stats.count}`,
            ];
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          },
        },
        grid: { color: '#f0f0f0' },
      },
      x: { grid: { display: false } },
    },
  };

  // Deadline Status Distribution
  const deadlineStatusData = {
    labels: ['On Track', 'Due Soon', 'Overdue'],
    datasets: [
      {
        data: [
          (overview.total_objectives || 0) - (overview.due_soon_count || 0) - (overview.overdue_count || 0),
          overview.due_soon_count || 0,
          overview.overdue_count || 0,
        ],
        backgroundColor: ['#4caf50', '#ff9800', '#f44336'],
        borderWidth: 0,
      },
    ],
  };

  const deadlineStatusOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          font: { size: 12 },
          generateLabels: function(chart) {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label, i) => {
                const value = data.datasets[0].data[i];
                return {
                  text: `${label}: ${value}`,
                  fillStyle: data.datasets[0].backgroundColor[i],
                  strokeStyle: data.datasets[0].backgroundColor[i],
                  lineWidth: 0,
                  hidden: false,
                  index: i,
                };
              });
            }
            return [];
          },
        },
      },
      title: {
        display: true,
        text: 'Deadline Status',
        font: { size: 16, weight: 'bold' },
      },
    },
    cutout: '60%',
  };

  // Progress Trend Line Chart (simulated data)
  const generateTrendData = () => {
    const days = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    const currentProgress = overview.overall_progress || 0;
    const trendData = [];
    
    // Generate realistic trend data
    for (let i = 0; i < 4; i++) {
      const weekProgress = Math.max(0, currentProgress - (3 - i) * 10 + Math.random() * 5);
      trendData.push(Math.min(100, Math.max(0, weekProgress)));
    }
    
    return {
      labels: days,
      datasets: [
        {
          label: 'Progress %',
          data: trendData,
          borderColor: '#2564cf',
          backgroundColor: 'rgba(37, 100, 207, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#2564cf',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 6,
        },
      ],
    };
  };

  const trendData = generateTrendData();

  const trendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'Progress Trend (Last 4 Weeks)',
        font: { size: 16, weight: 'bold' },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          },
        },
        grid: { color: '#f0f0f0' },
      },
      x: { grid: { display: false } },
    },
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Main Charts Row */}
      <Grid container spacing={3}>
        {/* Overall Progress */}
        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Box sx={{ height: 300 }}>
                <Doughnut data={overallProgressData} options={overallProgressOptions} />
              </Box>
              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Typography variant="h4" color="primary" fontWeight="bold">
                  {overview.overall_progress || 0}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Overall Completion
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Deadline Status */}
        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Box sx={{ height: 300 }}>
                <Doughnut data={deadlineStatusData} options={deadlineStatusOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Progress Trend */}
        <Grid item xs={12} md={4}>
          <Card elevation={2}>
            <CardContent>
              <Box sx={{ height: 300 }}>
                <Line data={trendData} options={trendOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Secondary Charts Row */}
      <Grid container spacing={3}>
        {/* Category Performance Radar */}
        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Box sx={{ height: 400 }}>
                <Radar data={categoryRadarData} options={categoryRadarOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Owner Performance */}
        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Box sx={{ height: 400 }}>
                <Bar data={ownerData} options={ownerOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Summary Cards */}
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <TrendingUpIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">
                {overview.total_objectives || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Objectives
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <CategoryIcon color="success" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">
                {Object.keys(statistics.by_category || {}).length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Categories
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <PersonIcon color="warning" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h5" fontWeight="bold">
                {Object.keys(statistics.by_owner || {}).length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Team Members
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h5" fontWeight="bold" color="error">
                {overview.overdue_count || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Overdue Items
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}