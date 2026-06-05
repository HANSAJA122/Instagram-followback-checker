import { InstagramUser } from '../types';

export function exportToCSV(users: InstagramUser[], filename: string) {
  if (users.length === 0) return;

  const headers = ['Username', 'Profile URL', 'Followed At (Timestamp)', 'Followed At (Date)'];
  
  const rows = users.map(user => {
    const dateStr = user.timestamp ? new Date(user.timestamp * 1000).toLocaleString() : '';
    return [
      user.username,
      user.profileUrl,
      user.timestamp ? user.timestamp.toString() : '',
      dateStr
    ];
  });

  const csvContent = [
    headers.join(','),
    ...rows.map(e => e.map(field => `"${field}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
