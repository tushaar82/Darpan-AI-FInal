import type { ReactNode } from 'react';
import { useAuthStore, hasPermission } from '@/store';
import type { UserRole } from '@/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface RBACGuardProps {
  children: ReactNode;
  requiredRole?: UserRole | UserRole[];
  requiredPermission?: string;
  fallback?: ReactNode;
  showUnauthorizedMessage?: boolean;
}

/**
 * RBACGuard - Role-Based Access Control Guard Component
 * 
 * Usage:
 * <RBACGuard requiredRole="principal">
 *   <SensitiveComponent />
 * </RBACGuard>
 * 
 * <RBACGuard requiredPermission="generate_ssr">
 *   <GenerateSSRButton />
 * </RBACGuard>
 */
export function RBACGuard({
  children,
  requiredRole,
  requiredPermission,
  fallback,
  showUnauthorizedMessage = true,
}: RBACGuardProps) {
  const { user } = useAuthStore();

  if (!user) {
    return showUnauthorizedMessage ? (
      <UnauthorizedMessage message="Please log in to access this feature" />
    ) : null;
  }

  // Check role requirements
  if (requiredRole) {
    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!roles.includes(user.role)) {
      return fallback || (showUnauthorizedMessage ? (
        <UnauthorizedMessage 
          message="You don't have permission to access this feature"
          requiredRole={roles}
        />
      ) : null);
    }
  }

  // Check permission requirements
  if (requiredPermission && !hasPermission(user.role, requiredPermission)) {
    return fallback || (showUnauthorizedMessage ? (
      <UnauthorizedMessage 
        message="You don't have the required permission for this action"
        requiredPermission={requiredPermission}
      />
    ) : null);
  }

  return <>{children}</>;
}

function UnauthorizedMessage({ 
  message, 
  requiredRole, 
  requiredPermission 
}: { 
  message: string; 
  requiredRole?: UserRole[];
  requiredPermission?: string;
}) {
  return (
    <Alert className="m-4 border-amber-500/50 bg-amber-50/50">
      <Lock className="h-4 w-4 text-amber-600" />
      <AlertTitle className="text-amber-800">Access Restricted</AlertTitle>
      <AlertDescription className="text-amber-700">
        <p className="mb-2">{message}</p>
        {requiredRole && (
          <p className="text-sm">
            Required role{requiredRole.length > 1 ? 's' : ''}: {' '}
            <span className="font-semibold">{requiredRole.join(', ')}</span>
          </p>
        )}
        {requiredPermission && (
          <p className="text-sm">
            Required permission: <span className="font-semibold">{requiredPermission}</span>
          </p>
        )}
      </AlertDescription>
    </Alert>
  );
}

interface RBACButtonProps {
  children: ReactNode;
  requiredPermission: string;
  onClick?: () => void;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
  disabled?: boolean;
}

/**
 * RBACButton - Button that only shows if user has permission
 */
export function RBACButton({
  children,
  requiredPermission,
  onClick,
  variant = 'default',
  size = 'default',
  className,
  disabled,
}: RBACButtonProps) {
  const { user } = useAuthStore();

  if (!user || !hasPermission(user.role, requiredPermission)) {
    return null;
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      <Shield className="h-4 w-4 mr-2" />
      {children}
    </Button>
  );
}

/**
 * useRBAC Hook - For programmatic permission checks
 * 
 * Usage:
 * const { canGenerateSSR, canManageUsers, canEditAll, role } = useRBAC();
 * if (canGenerateSSR) { ... }
 */
export function useRBAC() {
  const { user } = useAuthStore();

  if (!user) {
    return {
      isAuthenticated: false,
      role: null,
      canGenerateSSR: false,
      canManageUsers: false,
      canEditAll: false,
      canApprove: false,
      canViewAll: false,
      hasPermission: () => false,
    };
  }

  return {
    isAuthenticated: true,
    role: user.role,
    canGenerateSSR: hasPermission(user.role, 'generate_ssr'),
    canManageUsers: hasPermission(user.role, 'manage_users'),
    canEditAll: hasPermission(user.role, 'edit_all'),
    canApprove: hasPermission(user.role, 'approve'),
    canViewAll: hasPermission(user.role, 'view_all'),
    hasPermission: (action: string) => hasPermission(user.role, action),
  };
}

/**
 * RoleBadge - Shows user's role with appropriate styling
 */
export function RoleBadge({ role }: { role: UserRole }) {
  const roleConfig: Record<UserRole, { label: string; color: string; icon: React.ElementType }> = {
    principal: { label: 'Principal', color: 'bg-purple-100 text-purple-800', icon: Shield },
    iqac_coordinator: { label: 'IQAC Coordinator', color: 'bg-blue-100 text-blue-800', icon: Shield },
    hod: { label: 'HOD', color: 'bg-green-100 text-green-800', icon: Shield },
    faculty: { label: 'Faculty', color: 'bg-gray-100 text-gray-800', icon: Shield },
    accountant: { label: 'Accountant', color: 'bg-amber-100 text-amber-800', icon: Shield },
    cas_admin: { label: 'CAS Admin', color: 'bg-pink-100 text-pink-800', icon: Shield },
  };

  const config = roleConfig[role];
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  );
}

/**
 * Permission matrix for reference
 */
export const PERMISSION_MATRIX: Record<UserRole, string[]> = {
  principal: [
    'view_all',
    'edit_all',
    'approve',
    'generate_ssr',
    'generate_aqar',
    'manage_users',
    'view_audit_trail',
    'bulk_operations',
    'delete_data',
  ],
  iqac_coordinator: [
    'view_all',
    'edit_criteria',
    'review_narratives',
    'generate_ssr',
    'generate_aqar',
    'assign_tasks',
    'view_audit_trail',
    'bulk_operations',
  ],
  hod: [
    'view_criterion',
    'edit_criterion',
    'upload_documents',
    'input_data',
    'view_faculty',
    'assign_faculty_tasks',
  ],
  faculty: [
    'view_limited',
    'input_data',
    'upload_documents',
    'view_own_profile',
    'edit_own_profile',
  ],
  accountant: [
    'view_financial',
    'edit_financial',
    'upload_financial_docs',
    'view_financial_reports',
  ],
  cas_admin: [
    'view_all',
    'edit_profile',
    'manage_documents',
    'support_all',
    'view_audit_trail',
  ],
};
