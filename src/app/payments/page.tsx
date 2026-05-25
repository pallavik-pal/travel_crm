'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, MessageCircle, Check } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/constants';

const mockPayments = [
  {
    id: 1,
    bookingCode: 'BK-202505-ABC123',
    travelerName: 'Rajesh Kumar',
    tour: 'Thailand May Batch',
    totalAmount: 45000,
    advancePaid: 35000,
    balance: 10000,
    dueDate: '2026-05-15',
    status: 'overdue',
    paymentMode: 'bank transfer',
  },
  {
    id: 2,
    bookingCode: 'BK-202505-DEF456',
    travelerName: 'Priya Singh',
    tour: 'Thailand May Batch',
    totalAmount: 45000,
    advancePaid: 45000,
    balance: 0,
    dueDate: '2026-05-15',
    status: 'paid',
    paymentMode: 'card',
  },
  {
    id: 3,
    bookingCode: 'BK-202505-GHI789',
    travelerName: 'Amit Patel',
    tour: 'Kashmir June Batch',
    totalAmount: 35000,
    advancePaid: 15000,
    balance: 20000,
    dueDate: '2026-06-01',
    status: 'pending',
    paymentMode: 'upi',
  },
];

export default function PaymentsPage() {
  const [payments] = useState(mockPayments);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  let filteredPayments = payments.filter(
    (payment) =>
      payment.travelerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.bookingCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.tour.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filterStatus) {
    filteredPayments = filteredPayments.filter(
      (payment) => payment.status === filterStatus
    );
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      paid: 'bg-green-100 text-green-800',
      partial: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      overdue: 'bg-red-100 text-red-800',
    };

    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const totals = payments.reduce(
    (acc, payment) => ({
      collected: acc.collected + payment.advancePaid,
      pending: acc.pending + payment.balance,
      total: acc.total + payment.totalAmount,
    }),
    { collected: 0, pending: 0, total: 0 }
  );

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Payments</h1>
            <p className="text-gray-600">Track and manage traveler payments</p>
          </div>

          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4 mr-2" />
            Record Payment
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6 text-center">
              <p>Total Revenue</p>
              <p className="text-2xl font-bold">
                {formatCurrency(totals.total)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <p>Collected</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(totals.collected)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <p>Pending</p>
              <p className="text-2xl font-bold text-orange-600">
                {formatCurrency(totals.pending)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <p>Collection %</p>
              <p className="text-2xl font-bold">
                {Math.round((totals.collected / totals.total) * 100)}%
              </p>
            </CardContent>
          </Card>
        </div>

        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle>Record Payment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Amount</Label>
                  <Input type="number" />
                </div>

                <div>
                  <Label>Date</Label>
                  <Input type="date" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex gap-2">
          <Input
            placeholder="Search payments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border rounded px-3"
          >
            <option value="">All</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Payment Records</CardTitle>
            <CardDescription>{filteredPayments.length} records</CardDescription>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Traveler</TableHead>
                  <TableHead>Tour</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Paid</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Due</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>{payment.travelerName}</TableCell>
                    <TableCell>{payment.tour}</TableCell>
                    <TableCell>{formatCurrency(payment.totalAmount)}</TableCell>
                    <TableCell>{formatCurrency(payment.advancePaid)}</TableCell>
                    <TableCell>{formatCurrency(payment.balance)}</TableCell>
                    <TableCell>{formatDate(payment.dueDate)}</TableCell>

                    <TableCell>
                      <Badge className={getStatusColor(payment.status)}>
                        {payment.status}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <MessageCircle size={16} />
                        </Button>

                        {payment.balance > 0 && (
                          <Button size="sm" variant="outline">
                            <Check size={16} />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}