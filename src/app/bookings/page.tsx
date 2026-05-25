'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { formatDate, formatCurrency, ROOM_SHARING_OPTIONS, PAYMENT_MODES, GENDER_OPTIONS } from '@/lib/constants';

const mockBookings = [
  {
    id: 1,
    bookingCode: 'BK-202505-ABC123',
    travelerName: 'Rajesh Kumar',
    tour: 'Thailand May Batch',
    phone: '9876543210',
    email: 'rajesh@email.com',
    seat: 'A-01',
    roomSharing: 'double',
    totalAmount: 45000,
    advancePaid: 35000,
    balance: 10000,
    paymentStatus: 'partial',
    status: 'confirmed',
  },
  {
    id: 2,
    bookingCode: 'BK-202505-DEF456',
    travelerName: 'Priya Singh',
    tour: 'Thailand May Batch',
    phone: '9876543211',
    email: 'priya@email.com',
    seat: 'A-02',
    roomSharing: 'single',
    totalAmount: 45000,
    advancePaid: 45000,
    balance: 0,
    paymentStatus: 'paid',
    status: 'confirmed',
  },
  {
    id: 3,
    bookingCode: 'BK-202505-GHI789',
    travelerName: 'Amit Patel',
    tour: 'Kashmir June Batch',
    phone: '9876543212',
    email: 'amit@email.com',
    seat: 'B-01',
    roomSharing: 'triple',
    totalAmount: 35000,
    advancePaid: 15000,
    balance: 20000,
    paymentStatus: 'pending',
    status: 'confirmed',
  },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState(mockBookings);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTour, setSelectedTour] = useState('');

  const filteredBookings = bookings.filter(
    (booking) =>
      booking.travelerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.bookingCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.phone.includes(searchQuery)
  );

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      confirmed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      paid: 'bg-green-100 text-green-800',
      partial: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      overdue: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Bookings</h1>
            <p className="text-gray-600 mt-1">Manage traveler bookings and details</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4 mr-2" />
            New Booking
          </Button>
        </div>

      {/* Create Booking Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Booking</CardTitle>
            <CardDescription>Add a new traveler after advance payment</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              {/* Basic Information Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Basic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Full Name *</Label>
                    <Input placeholder="Traveler's full name" required />
                  </div>
                  <div>
                    <Label>Phone Number *</Label>
                    <Input placeholder="10-digit mobile number" required />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input type="email" placeholder="email@example.com" />
                  </div>
                  <div>
                    <Label>Gender</Label>
                    <Select>
                      <option value="">Select gender</option>
                      {GENDER_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label>Date of Birth</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>Address</Label>
                    <Input placeholder="Full address" />
                  </div>
                </div>
              </div>

              {/* Travel Information Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Travel Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Select Tour Batch *</Label>
                    <Select required>
                      <option value="">Choose tour</option>
                      <option value="thailand">Thailand May Batch</option>
                      <option value="kashmir">Kashmir June Batch</option>
                      <option value="dubai">Dubai July Batch</option>
                    </Select>
                  </div>
                  <div>
                    <Label>Pickup Point</Label>
                    <Input placeholder="e.g., Delhi Airport" />
                  </div>
                  <div>
                    <Label>Seat Number</Label>
                    <Input placeholder="Auto-assigned" disabled />
                  </div>
                  <div>
                    <Label>Room Sharing Preference</Label>
                    <Select>
                      <option value="">Select option</option>
                      {ROOM_SHARING_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>
              </div>

              {/* Documents Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Documents Upload</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Aadhaar</Label>
                    <Input type="file" />
                  </div>
                  <div>
                    <Label>PAN</Label>
                    <Input type="file" />
                  </div>
                  <div>
                    <Label>Passport</Label>
                    <Input type="file" />
                  </div>
                </div>
              </div>

              {/* Payment Information Section */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Payment Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Total Amount *</Label>
                    <Input type="number" placeholder="45000" required />
                  </div>
                  <div>
                    <Label>Advance Paid *</Label>
                    <Input type="number" placeholder="Advance amount" required />
                  </div>
                  <div>
                    <Label>Balance Amount</Label>
                    <Input type="number" placeholder="Auto-calculated" disabled />
                  </div>
                  <div>
                    <Label>Payment Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>Payment Mode</Label>
                    <Select>
                      <option value="">Select mode</option>
                      {PAYMENT_MODES.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label>Transaction ID</Label>
                    <Input placeholder="Reference/Transaction ID" />
                  </div>
                </div>
              </div>

              {/* Operations Fields */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Operations Fields</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>PNR</Label>
                    <Input placeholder="Flight PNR" />
                  </div>
                  <div>
                    <Label>Flight Status</Label>
                    <Select>
                      <option value="">Select status</option>
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </Select>
                  </div>
                  <div>
                    <Label>Visa Status</Label>
                    <Select>
                      <option value="">Select status</option>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </Select>
                  </div>
                  <div>
                    <Label>Hotel Status</Label>
                    <Select>
                      <option value="">Select status</option>
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  Create Booking
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Search */}
      <div className="flex gap-2">
        <Input
          placeholder="Search by name, booking code, or phone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-md"
        />
      </div>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>Bookings</CardTitle>
          <CardDescription>
            {filteredBookings.length} booking{filteredBookings.length !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking Code</TableHead>
                  <TableHead>Traveler Name</TableHead>
                  <TableHead>Tour</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Paid</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium">{booking.bookingCode}</TableCell>
                    <TableCell>{booking.travelerName}</TableCell>
                    <TableCell className="text-sm">{booking.tour}</TableCell>
                    <TableCell className="text-sm">{booking.phone}</TableCell>
                    <TableCell>{formatCurrency(booking.totalAmount)}</TableCell>
                    <TableCell>{formatCurrency(booking.advancePaid)}</TableCell>
                    <TableCell className="font-medium text-orange-600">
                      {formatCurrency(booking.balance)}
                    </TableCell>
                    <TableCell>
                      <Badge className={getPaymentStatusColor(booking.paymentStatus)}>
                        {booking.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(booking.status)}>
                        {booking.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" title="View">
                          <Eye size={16} />
                        </Button>
                        <Button size="sm" variant="ghost" title="Edit">
                          <Edit2 size={16} />
                        </Button>
                        <Button size="sm" variant="ghost" title="Delete">
                          <Trash2 size={16} className="text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      </div>
    </MainLayout>
  );
}
