export interface Owner {
  owner_id: number;
  full_name: string;
  phone: string;
  email?: string;
  address?: string;
}

export interface Employee {
  employee_id: number;
  full_name: string;
  phone: string;
  role: string;
  salary: number;
  hire_date: string;
  username?: string | null;
}

export interface Vehicle {
  vehicle_id: number;
  owner_id: number;
  make: string;
  model: string;
  year: number;
  vin: string;
  license_plate: string;
  owner?: Owner;
}

export interface Part {
  part_id: number;
  part_name: string;
  unit_price: number;
  quantity_in_stock: number;
  supplier?: string;
}

export interface Service {
  service_id: number;
  vehicle_id: number;
  employee_id: number;
  service_date: string;
  description?: string;
  labor_cost: number;
  status: "Pending" | "In Progress" | "Completed";
  vehicle?: Vehicle;
  employee?: Employee;
}

export interface ServicePart {
  service_id: number;
  part_id: number;
  quantity_used: number;
  service?: Service;
  part?: Part;
}

export interface ServiceRequest {
  request_id: number;
  full_name: string;
  phone: string;
  message?: string;
  status: "New" | "Contacted" | "Scheduled" | "Closed";
  created_at: string;
}

export interface LowStockItem {
  part_id: number;
  part_name: string;
  quantity_in_stock: number;
}

export interface DashboardStats {
  total_owners: number;
  total_employees: number;
  total_vehicles: number;
  total_parts: number;
  total_services: number;
  pending_services: number;
  in_progress_services: number;
  completed_services: number;
  low_stock_parts: number;
  out_of_stock_parts: number;
  new_booking_requests: number;
  total_revenue: number;
  monthly_revenue: number;
  today_revenue: number;
  low_stock_items: LowStockItem[];
}

export interface MonthlyRevenue {
  month: string;
  label: string;
  labor_revenue: number;
  parts_revenue: number;
  total_revenue: number;
  service_count: number;
}

export interface TopPart {
  part_id: number;
  part_name: string;
  quantity_sold: number;
  revenue: number;
}

export interface EmployeePerformance {
  employee_id: number;
  full_name: string;
  role: string;
  services_count: number;
  total_revenue: number;
}

export interface StatusBreakdown {
  status: string;
  count: number;
}

export interface AnalyticsData {
  monthly_revenue: MonthlyRevenue[];
  top_parts: TopPart[];
  employee_performance: EmployeePerformance[];
  status_breakdown: StatusBreakdown[];
}

export interface InvoicePart {
  part_name: string;
  quantity_used: number;
  unit_price: number;
}

export interface InvoiceService {
  service_id: number;
  service_date: string;
  description: string;
  labor_cost: number;
  status: string;
  tax_percent: number;
  discount_amount: number;
  payment_method: string | null;
  vehicle_id: number;
  make: string;
  model: string;
  year: number;
  vin: string;
  license_plate: string;
  owner_id: number;
  owner_name: string;
  owner_phone: string;
  owner_email: string;
  owner_address: string;
  employee_id: number | null;
  employee_name: string | null;
}

export interface InvoiceData {
  service: InvoiceService;
  parts: InvoicePart[];
}

// Generic shape every entity in this app conforms to (all have a numeric id field)
export type WithId = { [key: string]: any };