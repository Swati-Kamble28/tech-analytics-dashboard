export const monthlyPerformance = [
  { month: 'Jan', revenue: 81, cost: 42, tickets: 115, incidents: 7 },
  { month: 'Feb', revenue: 88, cost: 47, tickets: 123, incidents: 6 },
  { month: 'Mar', revenue: 94, cost: 49, tickets: 132, incidents: 5 },
  { month: 'Apr', revenue: 102, cost: 53, tickets: 118, incidents: 8 },
  { month: 'May', revenue: 109, cost: 56, tickets: 140, incidents: 4 },
  { month: 'Jun', revenue: 117, cost: 59, tickets: 146, incidents: 3 },
  { month: 'Jul', revenue: 121, cost: 60, tickets: 149, incidents: 3 },
  { month: 'Aug', revenue: 127, cost: 64, tickets: 153, incidents: 4 }
];

export const teamMetrics = [
  { id: 1, team: 'Frontend', lead: 'Nina Keller', velocity: 91, uptime: 99.8, openIssues: 5, region: 'Europe' },
  { id: 2, team: 'Backend', lead: 'Omar Khan', velocity: 87, uptime: 99.6, openIssues: 8, region: 'Europe' },
  { id: 3, team: 'Data Platform', lead: 'Lea Fischer', velocity: 89, uptime: 99.9, openIssues: 4, region: 'Global' },
  { id: 4, team: 'QA', lead: 'Marta Silva', velocity: 84, uptime: 99.7, openIssues: 6, region: 'Global' },
  { id: 5, team: 'Tech Ops', lead: 'Jonas Weber', velocity: 86, uptime: 99.9, openIssues: 3, region: 'Europe' },
  { id: 6, team: 'Finance Systems', lead: 'Sofia Marin', velocity: 82, uptime: 99.5, openIssues: 7, region: 'MENA' }
];

export const systemHealth = [
  { name: 'Healthy', value: 74 },
  { name: 'Warning', value: 18 },
  { name: 'Critical', value: 8 }
];

export const activityFeed = [
  { time: '09:10', title: 'Revenue sync completed', detail: 'BigQuery refresh finished for executive dashboard.' },
  { time: '10:05', title: 'API latency alert resolved', detail: 'Investigated spike in internal reporting service.' },
  { time: '11:20', title: 'KPI definition updated', detail: 'Finance-approved margin formula deployed to reports.' },
  { time: '12:45', title: 'QA data check', detail: 'Resolved mismatch between UI totals and source tables.' }
];

export const summaryCards = [
  {
    title: 'Monthly Revenue',
    value: '€127K',
    delta: '+8.2%',
    hint: 'vs previous month'
  },
  {
    title: 'Active Products',
    value: '48',
    delta: '+3',
    hint: 'currently monitored'
  },
  {
    title: 'Reporting Accuracy',
    value: '99.4%',
    delta: '+0.6%',
    hint: 'validated datasets'
  },
  {
    title: 'Open Incidents',
    value: '12',
    delta: '-4',
    hint: 'from last week'
  }
];
