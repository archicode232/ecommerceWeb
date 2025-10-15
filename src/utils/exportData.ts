// Export data utilities

export const exportToCSV = (data: any[], filename: string) => {
  if (data.length === 0) return;

  // Get headers from first object
  const headers = Object.keys(data[0]);
  
  // Create CSV content
  const csvContent = [
    headers.join(','), // Header row
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        // Escape commas and quotes
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    ),
  ].join('\n');

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportOrdersToCSV = (orders: any[]) => {
  const formattedOrders = orders.map(order => ({
    'Order ID': order.id,
    'Customer': order.customer || 'Guest',
    'Date': order.date,
    'Status': order.status,
    'Items': order.items,
    'Total': `$${order.total.toFixed(2)}`,
  }));
  
  exportToCSV(formattedOrders, `orders_${new Date().toISOString().split('T')[0]}`);
};

export const exportProductsToCSV = (products: any[]) => {
  const formattedProducts = products.map(product => ({
    'ID': product.id,
    'Name': product.name,
    'Category': product.category,
    'Price': product.price,
    'Stock': product.stock,
    'Rating': product.rating,
    'Reviews': product.reviews,
  }));
  
  exportToCSV(formattedProducts, `products_${new Date().toISOString().split('T')[0]}`);
};

export const exportCustomersToCSV = (customers: any[]) => {
  const formattedCustomers = customers.map(customer => ({
    'ID': customer.id,
    'Name': customer.name,
    'Email': customer.email,
    'Total Orders': customer.totalOrders || 0,
    'Total Spent': customer.totalSpent || 0,
    'Join Date': customer.joinDate,
  }));
  
  exportToCSV(formattedCustomers, `customers_${new Date().toISOString().split('T')[0]}`);
};
