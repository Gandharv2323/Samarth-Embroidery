export const saveToDatabase = (type: 'users' | 'newsletter', data: any) => {
    try {
        const existingData = JSON.parse(localStorage.getItem(type) || '[]');
        const newData = {
            id: Date.now(),
            date: new Date().toLocaleString(),
            ...data
        };
        const updatedData = [...existingData, newData];
        localStorage.setItem(type, JSON.stringify(updatedData));
        return true;
    } catch (error) {
        console.error('Error saving to simulated database:', error);
        return false;
    }
};

export const downloadDatabase = (type: 'users' | 'newsletter') => {
    try {
        const data = JSON.parse(localStorage.getItem(type) || '[]');
        if (data.length === 0) {
            alert('No data to export!');
            return;
        }

        // Get headers from first object
        const headers = Object.keys(data[0]);

        // Convert to CSV
        const csvContent = [
            headers.join(','), // Header row
            ...data.map((row: any) => headers.map(fieldName => {
                // Handle strings with commas
                const cell = row[fieldName]?.toString() || '';
                return cell.includes(',') ? `"${cell}"` : cell;
            }).join(','))
        ].join('\n');

        // Create download blob
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `${type}_data_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error('Error exporting database:', error);
        alert('Failed to export data');
    }
};
