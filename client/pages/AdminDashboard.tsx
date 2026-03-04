import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  Search,
  Plus,
  MoreVertical,
  CheckCircle2,
  Clock,
  Truck,
  DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/Layout';

const stats = [
  { label: 'Total Sales', value: '$128,450', icon: DollarSign, trend: '+12.5%', color: 'text-green-500' },
  { label: 'Total Orders', value: '1,240', icon: ShoppingBag, trend: '+8.2%', color: 'text-blue-500' },
  { label: 'Total Customers', value: '8,420', icon: Users, trend: '+15.1%', color: 'text-purple-500' },
  { label: 'Low Stock Alert', value: '12 Items', icon: AlertTriangle, trend: 'Critical', color: 'text-destructive' },
];

const recentOrders = [
  { id: '#UA-8392', customer: 'Alex Rivera', status: 'Paid', date: '2024-03-20', total: '$145.00' },
  { id: '#UA-8391', customer: 'Sarah Chen', status: 'Shipped', date: '2024-03-19', total: '$89.00' },
  { id: '#UA-8390', customer: 'Marcus J.', status: 'Pending', date: '2024-03-19', total: '$210.00' },
  { id: '#UA-8389', customer: 'Elena S.', status: 'Completed', date: '2024-03-18', total: '$65.00' },
];

const products = [
  { id: '1', name: 'Cyberpunk Oversized Hoodie', stock: 12, price: '$89.00', status: 'Active' },
  { id: '2', name: 'Techwear Utility Joggers', stock: 5, price: '$120.00', status: 'Active' },
  { id: '3', name: 'Neon Night Graphic Tee', stock: 24, price: '$45.00', status: 'Active' },
  { id: '4', name: 'Urban Explorer Bomber Jacket', stock: 2, price: '$160.00', status: 'Low Stock' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <Layout>
      <div className="container py-12">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Admin Sidebar */}
          <aside className="w-full md:w-64 space-y-2 border-r border-primary/5 pr-8">
            <h2 className="px-4 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4">Admin Control</h2>
            <button 
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all
                ${activeTab === 'overview' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted italic'}`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Overview</span>
            </button>
            <button 
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all
                ${activeTab === 'products' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted italic'}`}
            >
              <Package className="h-4 w-4" />
              <span>Products</span>
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all
                ${activeTab === 'orders' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted italic'}`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Orders</span>
            </button>
            <button 
              onClick={() => setActiveTab('customers')}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all
                ${activeTab === 'customers' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted italic'}`}
            >
              <Users className="h-4 w-4" />
              <span>Customers</span>
            </button>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            {activeTab === 'overview' && (
              <div className="space-y-12">
                <div className="flex justify-between items-end border-b pb-6">
                  <div>
                    <h1 className="text-5xl font-display font-bold uppercase italic tracking-tighter">Dashboard</h1>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground italic">Real-time store performance analytics</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Button variant="outline" className="rounded-none border-primary/20 text-[10px] font-bold uppercase tracking-widest h-10">
                      Download Report
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="bg-muted/20 border border-primary/5 p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <stat.icon className={`h-5 w-5 ${stat.color}`} />
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                          {stat.trend}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-display font-bold tracking-tighter italic">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h3 className="text-xl font-display font-bold uppercase italic tracking-tight border-b pb-4">Recent Orders</h3>
                    <div className="space-y-4">
                      {recentOrders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4 bg-muted/10 border border-primary/5 hover:bg-muted/20 transition-all cursor-pointer group">
                          <div className="flex items-center space-x-4">
                            <div className="h-10 w-10 bg-primary/5 rounded-full flex items-center justify-center text-[10px] font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                              {order.id.slice(1, 3)}
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-widest">{order.id}</p>
                              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium italic">{order.customer}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold tracking-tighter">{order.total}</p>
                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 italic">{order.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xl font-display font-bold uppercase italic tracking-tight border-b pb-4">Store Activity</h3>
                    <div className="p-8 border-2 border-dashed border-primary/5 flex flex-center text-center items-center justify-center min-h-[300px]">
                      <div className="space-y-2">
                        <TrendingUp className="h-12 w-12 mx-auto text-primary opacity-20" />
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground italic">Activity analytics chart loading...</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-12">
                <div className="flex justify-between items-end border-b pb-6">
                  <div>
                    <h1 className="text-5xl font-display font-bold uppercase italic tracking-tighter">Inventory</h1>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground italic">Manage your drops and stock levels</p>
                  </div>
                  <Button className="rounded-none h-14 px-10 text-base font-bold uppercase tracking-[0.2em] italic">
                    <Plus className="mr-2 h-5 w-5" /> Add Product
                  </Button>
                </div>

                <div className="flex items-center space-x-4 max-w-md">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="SEARCH PRODUCTS..." className="pl-10 rounded-none border-primary/20 bg-muted/30 h-11 uppercase text-xs tracking-widest font-medium" />
                  </div>
                  <Button variant="outline" className="h-11 rounded-none uppercase tracking-widest text-[10px] font-bold border-primary/20">Filter</Button>
                </div>

                <div className="border border-primary/5 bg-muted/5">
                  <div className="grid grid-cols-5 p-4 border-b border-primary/5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground italic">
                    <div className="col-span-2">Product Details</div>
                    <div className="text-center">Stock</div>
                    <div className="text-center">Price</div>
                    <div className="text-right">Action</div>
                  </div>
                  <div className="divide-y divide-primary/5">
                    {products.map((p) => (
                      <div key={p.id} className="grid grid-cols-5 p-4 items-center hover:bg-muted/10 transition-all">
                        <div className="col-span-2 flex items-center space-x-4">
                          <div className="h-10 w-10 bg-muted shrink-0" />
                          <div>
                            <p className="text-xs font-bold uppercase tracking-tight italic">{p.name}</p>
                            <span className={`text-[10px] font-bold uppercase tracking-widest italic ${p.status === 'Low Stock' ? 'text-destructive' : 'text-primary'}`}>
                              {p.status}
                            </span>
                          </div>
                        </div>
                        <div className="text-center text-xs font-bold font-display italic tracking-widest">{p.stock}</div>
                        <div className="text-center text-xs font-bold tracking-tighter">{p.price}</div>
                        <div className="text-right">
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-12 text-center py-24 border-2 border-dashed border-primary/5 opacity-40">
                <ShoppingBag className="h-24 w-24 mx-auto mb-4" />
                <h2 className="text-4xl font-display font-bold uppercase italic tracking-tighter">Order Management System</h2>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] italic">Continue prompting to fill in full order management module.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </Layout>
  );
}
