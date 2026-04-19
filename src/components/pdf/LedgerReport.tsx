import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
import { CustomerWithBalance, Transaction } from '@/types';

// Register nice font for PDF
Font.register({
  family: 'Helvetica',
  fonts: [
    { src: 'https://cdn.jsdelivr.net/npm/@canvas-fonts/helvetica@1.0.4/Helvetica.ttf' } // Using standard font fallback
  ]
});

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    padding: 30,
    fontFamily: 'Helvetica'
  },
  header: {
    marginBottom: 20,
    borderBottom: '1pt solid #e2e8f0',
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 700,
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1
  },
  customerBox: {
    backgroundColor: '#f8fafc',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  textLg: { fontSize: 16, color: '#0f172a', fontWeight: 'bold' },
  textMd: { fontSize: 12, color: '#334155' },
  textSm: { fontSize: 10, color: '#64748b' },
  balanceLabel: { fontSize: 10, color: '#64748b', marginBottom: 4 },
  balanceAmt: { fontSize: 18, color: '#f43f5e', fontWeight: 'bold' },
  
  table: { 
    display: "flex", 
    width: "auto", 
    borderStyle: "solid", 
    borderWidth: 1, 
    borderColor: '#e2e8f0',
    borderRightWidth: 0, 
    borderBottomWidth: 0 
  }, 
  tableRow: { 
    margin: "auto", 
    flexDirection: "row" 
  }, 
  tableColHeader: { 
    width: "25%", 
    borderStyle: "solid", 
    borderWidth: 1, 
    borderColor: '#e2e8f0',
    borderLeftWidth: 0, 
    borderTopWidth: 0,
    backgroundColor: '#f1f5f9',
    padding: 5
  }, 
  tableCol: { 
    width: "25%", 
    borderStyle: "solid", 
    borderWidth: 1, 
    borderColor: '#e2e8f0',
    borderLeftWidth: 0, 
    borderTopWidth: 0,
    padding: 5
  }, 
  tableCellHeader: { margin: "auto", marginTop: 5, fontSize: 10, fontWeight: 'bold' }, 
  tableCell: { margin: "auto", marginTop: 5, fontSize: 10 },
  dangerText: { color: '#f43f5e' },
  successText: { color: '#10b981' }
});

export const CustomerLedgerDocument = ({ 
  customer, 
  transactions 
}: { 
  customer: CustomerWithBalance, 
  transactions: Transaction[] 
}) => {
  const isAllCustomers = !transactions; // A flag if we want to expand this to All Customers 

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>CreditBook Statement</Text>
          <Text style={styles.subtitle}>Generated on {new Date().toLocaleDateString()}</Text>
        </View>

        <View style={styles.customerBox}>
          <View>
            <Text style={styles.textLg}>{customer.name}</Text>
            {customer.phone && <Text style={styles.textMd}>Phone: {customer.phone}</Text>}
            <Text style={styles.textSm}>Statement Date: {new Date().toLocaleDateString()}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.balanceLabel}>Total Pending Balance</Text>
            <Text style={styles.balanceAmt}>Rs. {Number(customer.pending_balance).toFixed(2)}</Text>
          </View>
        </View>

        <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 10, color: '#334155' }}>
          Transaction History
        </Text>

        <View style={styles.table}> 
          {/* Header */}
          <View style={styles.tableRow}> 
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Date</Text></View> 
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Item</Text></View> 
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Type</Text></View> 
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Amount (Rs.)</Text></View> 
          </View> 
          {/* Rows */}
          {transactions.map((t, i) => (
            <View style={styles.tableRow} key={i}> 
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{new Date(t.created_at).toLocaleDateString()}</Text>
              </View> 
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{t.item_name}</Text>
              </View> 
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{t.type}</Text>
              </View> 
              <View style={styles.tableCol}>
                <Text style={[styles.tableCell, t.type === 'credit' ? styles.dangerText : styles.successText]}>
                  {t.type === 'payment' ? '-' : '+'}{t.amount}
                </Text>
              </View> 
            </View> 
          ))}
        </View>

        {transactions.length === 0 && (
          <Text style={{ fontSize: 10, color: '#94a3b8', textAlign: 'center', marginTop: 20 }}>
            No transactions recorded.
          </Text>
        )}

      </Page>
    </Document>
  );
};
