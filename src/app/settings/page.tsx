'use client';

import React from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your CRM preferences and configurations</p>
        </div>

        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
            <CardDescription>Basic application settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Organization Name</Label>
              <Input placeholder="Your organization name" value="Travel Adventures Inc." />
            </div>
            <div>
              <Label>Default Currency</Label>
              <Input placeholder="INR" value="INR" disabled />
            </div>
            <div>
              <Label>Timezone</Label>
              <Input placeholder="IST" value="IST" disabled />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        {/* User Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>User Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Notifications</Label>
              <div className="mt-2 space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" defaultChecked className="mr-2" />
                  <span>Email notifications</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" defaultChecked className="mr-2" />
                  <span>SMS alerts for payments</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span>Daily summary report</span>
                </label>
              </div>
            </div>
            <Button>Save Preferences</Button>
          </CardContent>
        </Card>

        {/* Account Information */}
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Email Address</Label>
              <Input placeholder="admin@example.com" value="admin@example.com" disabled />
            </div>
            <div>
              <Label>Role</Label>
              <Input placeholder="Admin" value="Admin" disabled />
            </div>
            <Button variant="outline">Change Password</Button>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
