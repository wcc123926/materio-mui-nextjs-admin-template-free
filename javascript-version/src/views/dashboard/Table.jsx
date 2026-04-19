'use client'

// React Imports
import { useState, useEffect, useCallback } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import ButtonGroup from '@mui/material/ButtonGroup'
import Skeleton from '@mui/material/Skeleton'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Divider from '@mui/material/Divider'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import DialogContentText from '@mui/material/DialogContentText'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import ListItemIcon from '@mui/material/ListItemIcon'
import Avatar from '@mui/material/Avatar'
import Badge from '@mui/material/Badge'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'

// Third-party Imports
import classnames from 'classnames'

// Components Imports
import CustomAvatar from '@core/components/mui/Avatar'
import OptionMenu from '@core/components/option-menu'

// Styles Imports
import tableStyles from '@core/styles/table.module.css'

// Mock Data
const rowsData = [
  {
    id: 1,
    avatarSrc: '/images/avatars/1.png',
    name: 'Jordan Stevenson',
    username: '@amiccoo',
    email: 'Jacinthe_Blick@hotmail.com',
    iconClass: 'text-primary',
    roleIcon: 'ri-vip-crown-line',
    role: 'Admin',
    status: 'pending',
    lastActive: '2024-01-15 14:30',
    joinDate: '2023-06-15',
    phone: '+1 (555) 123-4567',
    location: 'New York, USA',
    totalOrders: 127,
    totalSpent: '$45,890',
    tags: ['VIP', 'Early Access'],
    notes: 'High-value customer, needs special attention'
  },
  {
    id: 2,
    avatarSrc: '/images/avatars/2.png',
    name: 'Richard Payne',
    username: '@brossiter15',
    email: 'Jaylon_Bartell3@gmail.com',
    iconClass: 'text-warning',
    roleIcon: 'ri-edit-box-line',
    role: 'Editor',
    status: 'active',
    lastActive: '2024-01-15 15:45',
    joinDate: '2023-08-20',
    phone: '+1 (555) 234-5678',
    location: 'Los Angeles, USA',
    totalOrders: 89,
    totalSpent: '$32,450',
    tags: ['Content Creator'],
    notes: ''
  },
  {
    id: 3,
    avatarSrc: '/images/avatars/3.png',
    name: 'Jennifer Summers',
    username: '@jsbemblinf',
    email: 'Tristin_Johnson@gmail.com',
    iconClass: 'text-error',
    roleIcon: 'ri-computer-line',
    role: 'Author',
    status: 'active',
    lastActive: '2024-01-14 09:20',
    joinDate: '2023-05-10',
    phone: '+1 (555) 345-6789',
    location: 'Chicago, USA',
    totalOrders: 56,
    totalSpent: '$18,760',
    tags: [],
    notes: ''
  },
  {
    id: 4,
    avatarSrc: '/images/avatars/4.png',
    name: 'Mr. Justin Richardson',
    username: '@justin45',
    email: 'Toney21@yahoo.com',
    iconClass: 'text-warning',
    roleIcon: 'ri-edit-box-line',
    role: 'Editor',
    status: 'pending',
    lastActive: '2024-01-13 18:15',
    joinDate: '2023-09-05',
    phone: '+1 (555) 456-7890',
    location: 'Houston, USA',
    totalOrders: 34,
    totalSpent: '$12,340',
    tags: ['New User'],
    notes: 'Pending account verification'
  },
  {
    id: 5,
    avatarSrc: '/images/avatars/5.png',
    name: 'Nicholas Tanner',
    username: '@tannernic',
    email: 'Hunter_Kuhic68@hotmail.com',
    iconClass: 'text-info',
    roleIcon: 'ri-pie-chart-2-line',
    role: 'Maintainer',
    status: 'active',
    lastActive: '2024-01-15 11:30',
    joinDate: '2023-04-18',
    phone: '+1 (555) 567-8901',
    location: 'Phoenix, USA',
    totalOrders: 156,
    totalSpent: '$67,890',
    tags: ['VIP', 'Top Contributor'],
    notes: 'Very active community member'
  },
  {
    id: 6,
    avatarSrc: '/images/avatars/6.png',
    name: 'Crystal Mays',
    username: '@crystal99',
    email: 'Norene_Bins@yahoo.com',
    iconClass: 'text-warning',
    roleIcon: 'ri-edit-box-line',
    role: 'Editor',
    status: 'pending',
    lastActive: '2024-01-12 14:45',
    joinDate: '2023-10-22',
    phone: '+1 (555) 678-9012',
    location: 'Seattle, USA',
    totalOrders: 12,
    totalSpent: '$5,670',
    tags: ['New User'],
    notes: ''
  },
  {
    id: 7,
    avatarSrc: '/images/avatars/7.png',
    name: 'Mary Garcia',
    username: '@marygarcia4',
    email: 'Emmitt.Walker14@hotmail.com',
    iconClass: 'text-info',
    roleIcon: 'ri-pie-chart-2-line',
    role: 'Maintainer',
    status: 'inactive',
    lastActive: '2023-12-20 09:15',
    joinDate: '2023-03-12',
    phone: '+1 (555) 789-0123',
    location: 'Denver, USA',
    totalOrders: 234,
    totalSpent: '$89,120',
    tags: ['VIP', 'Loyal'],
    notes: 'Account temporarily disabled - needs review'
  },
  {
    id: 8,
    avatarSrc: '/images/avatars/8.png',
    name: 'Megan Roberts',
    username: '@megan78',
    email: 'Patrick.Howe73@gmail.com',
    iconClass: 'text-success',
    roleIcon: 'ri-user-3-line',
    role: 'Subscriber',
    status: 'active',
    lastActive: '2024-01-15 16:20',
    joinDate: '2023-11-30',
    phone: '+1 (555) 890-1234',
    location: 'Miami, USA',
    totalOrders: 8,
    totalSpent: '$3,450',
    tags: [],
    notes: ''
  }
]

// Status Types
const STATUS = {
  LOADING: 'loading',
  SUCCESS: 'success',
  EMPTY: 'empty',
  ERROR: 'error'
}

// User Status Options
const USER_STATUS = {
  active: { label: 'Active', color: 'success', icon: 'ri-checkbox-circle-line' },
  pending: { label: 'Pending', color: 'warning', icon: 'ri-time-line' },
  inactive: { label: 'Inactive', color: 'secondary', icon: 'ri-pause-circle-line' },
  archived: { label: 'Archived', color: 'default', icon: 'ri-archive-line' }
}

// Role Options
const ROLES = ['All Roles', 'Admin', 'Editor', 'Author', 'Maintainer', 'Subscriber']

// Filter Options
const STATUS_FILTERS = ['All Status', 'active', 'pending', 'inactive', 'archived']

// Loading Skeleton Component
const TableSkeleton = () => {
  return (
    <div className='overflow-x-auto'>
      <table className={tableStyles.table}>
        <thead>
          <tr>
            <th><Skeleton variant='text' width={80} /></th>
            <th><Skeleton variant='text' width={100} /></th>
            <th><Skeleton variant='text' width={60} /></th>
            <th><Skeleton variant='text' width={60} /></th>
            <th><Skeleton variant='text' width={80} /></th>
            <th><Skeleton variant='text' width={60} /></th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3, 4, 5].map((index) => (
            <tr key={index}>
              <td className='!plb-1'>
                <div className='flex items-center gap-3'>
                  <Skeleton variant='circular' width={34} height={34} />
                  <div className='flex flex-col gap-1'>
                    <Skeleton variant='text' width={120} />
                    <Skeleton variant='text' width={80} />
                  </div>
                </div>
              </td>
              <td className='!plb-1'>
                <Skeleton variant='text' width={180} />
              </td>
              <td className='!plb-1'>
                <div className='flex gap-2'>
                  <Skeleton variant='circular' width={22} height={22} />
                  <Skeleton variant='text' width={60} />
                </div>
              </td>
              <td className='!pb-1'>
                <Skeleton variant='rounded' width={70} height={24} />
              </td>
              <td className='!plb-1'>
                <Skeleton variant='text' width={100} />
              </td>
              <td className='!pb-1'>
                <Skeleton variant='text' width={80} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Empty State Component
const EmptyState = ({ searchTerm, filters, onClearFilters, onRefresh }) => {
  const hasActiveFilters = searchTerm || filters.role !== 'All Roles' || filters.status !== 'All Status'

  return (
    <CardContent className='flex flex-col items-center justify-center py-16'>
      <Box className='mb-6'>
        <i className={hasActiveFilters ? 'ri-search-line text-6xl text-textSecondary' : 'ri-inbox-line text-6xl text-textSecondary'} />
      </Box>
      <Typography variant='h6' className='mb-2 font-medium text-textPrimary'>
        {hasActiveFilters ? '未找到匹配结果' : '暂无数据'}
      </Typography>
      <Typography variant='body2' className='mb-6 text-center text-textSecondary max-w-md'>
        {hasActiveFilters
          ? `没有找到与筛选条件匹配的用户。请尝试调整搜索关键词或筛选条件。`
          : '当前没有任何用户数据。您可以添加新用户或刷新页面重新加载数据。'
        }
      </Typography>
      <Box className='flex gap-3'>
        {hasActiveFilters && (
          <Button variant='contained' color='primary' onClick={onClearFilters}>
            <i className='ri-filter-off-line mr-2' />
            清除筛选
          </Button>
        )}
        <Button variant={hasActiveFilters ? 'outlined' : 'contained'} color={hasActiveFilters ? 'secondary' : 'primary'} onClick={onRefresh}>
          <i className='ri-refresh-line mr-2' />
          刷新数据
        </Button>
      </Box>
    </CardContent>
  )
}

// Error State Component
const ErrorState = ({ error, onRetry }) => {
  const getErrorMessage = (err) => {
    const errorMessages = {
      network: '网络连接失败，请检查您的网络连接后重试。',
      timeout: '请求超时，服务器响应时间过长。',
      server: '服务器内部错误，请稍后再试。',
      unauthorized: '您没有权限访问此数据，请重新登录。',
      default: '加载数据时发生未知错误。'
    }
    return errorMessages[err] || errorMessages.default
  }

  const getErrorIcon = (err) => {
    const icons = {
      network: 'ri-wifi-off-line',
      timeout: 'ri-time-line',
      server: 'ri-server-line',
      unauthorized: 'ri-lock-line',
      default: 'ri-error-warning-line'
    }
    return icons[err] || icons.default
  }

  const getErrorAction = (err) => {
    if (err === 'network') return '提示：请检查您的 Wi-Fi 或移动数据连接'
    if (err === 'timeout') return '提示：您的网络可能较慢，请稍后重试'
    if (err === 'unauthorized') return '提示：您的登录状态可能已过期'
    return ''
  }

  return (
    <CardContent className='flex flex-col items-center justify-center py-16'>
      <Box className='mb-6'>
        <i className={`${getErrorIcon(error)} text-6xl text-error`} />
      </Box>
      <Typography variant='h6' className='mb-2 font-medium text-textPrimary'>
        加载失败
      </Typography>
      <Alert severity='error' className='mb-6 max-w-md w-full'>
        <Typography variant='body2'>{getErrorMessage(error)}</Typography>
        {getErrorAction(error) && (
          <Typography variant='caption' className='block mt-1'>
            {getErrorAction(error)}
          </Typography>
        )}
      </Alert>
      <Box className='flex gap-3'>
        <Button variant='contained' color='primary' onClick={onRetry} startIcon={<i className='ri-refresh-line' />}>
          重新加载
        </Button>
        {error === 'unauthorized' && (
          <Button variant='outlined' color='secondary' startIcon={<i className='ri-login-box-line' />}>
            重新登录
          </Button>
        )}
      </Box>
    </CardContent>
  )
}

// User Detail Drawer Component
const UserDetailDrawer = ({ user, open, onClose, onStatusChange, onArchive }) => {
  const [activeTab, setActiveTab] = useState(0)

  if (!user) return null

  const statusInfo = USER_STATUS[user.status] || USER_STATUS.active

  return (
    <Drawer
      anchor='right'
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: { xs: '100%', sm: 480 } } }}
    >
      <Box className='p-6'>
        <Box className='flex items-center justify-between mb-6'>
          <Typography variant='h6' className='font-medium'>用户详情</Typography>
          <IconButton onClick={onClose} size='small'>
            <i className='ri-close-line text-xl' />
          </IconButton>
        </Box>

        <Box className='flex items-center gap-4 mb-6 p-4 bg-actionHover rounded-lg'>
          <Badge
            overlap='circular'
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={
              <Box
                className='w-3 h-3 rounded-full border-2 border-background-paper'
                sx={{ backgroundColor: user.status === 'active' ? 'var(--mui-palette-success-main)' : 'var(--mui-palette-text-disabled)' }}
              />
            }
          >
            <Avatar src={user.avatarSrc} sx={{ width: 64, height: 64 }} />
          </Badge>
          <Box>
            <Typography variant='h5' className='font-medium'>{user.name}</Typography>
            <Typography variant='body2' color='text.secondary'>{user.username}</Typography>
            <Chip
              label={statusInfo.label}
              color={statusInfo.color === 'default' ? 'default' : statusInfo.color}
              variant='outlined'
              size='small'
              className='mt-2'
              icon={<i className={statusInfo.icon} />}
            />
          </Box>
        </Box>

        <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} className='mb-4'>
          <Tab label='基本信息' />
          <Tab label='活动记录' />
          <Tab label='操作日志' />
        </Tabs>

        <Box className='overflow-y-auto' style={{ maxHeight: 'calc(100vh - 400px)' }}>
          {activeTab === 0 && (
            <List disablePadding>
              <ListItem className='flex-col items-start gap-1'>
                <Typography variant='caption' color='text.secondary'>邮箱地址</Typography>
                <ListItemText primary={user.email} />
              </ListItem>
              <Divider />
              <ListItem className='flex-col items-start gap-1'>
                <Typography variant='caption' color='text.secondary'>联系电话</Typography>
                <ListItemText primary={user.phone || '未设置'} />
              </ListItem>
              <Divider />
              <ListItem className='flex-col items-start gap-1'>
                <Typography variant='caption' color='text.secondary'>所在地</Typography>
                <ListItemText
                  primary={
                    <Box className='flex items-center gap-2'>
                      <i className='ri-map-pin-line text-textSecondary' />
                      {user.location}
                    </Box>
                  }
                />
              </ListItem>
              <Divider />
              <ListItem className='flex-col items-start gap-1'>
                <Typography variant='caption' color='text.secondary'>角色</Typography>
                <ListItemText
                  primary={
                    <Box className='flex items-center gap-2'>
                      <i className={classnames(user.roleIcon, user.iconClass)} />
                      {user.role}
                    </Box>
                  }
                />
              </ListItem>
              <Divider />
              <ListItem className='flex-col items-start gap-1'>
                <Typography variant='caption' color='text.secondary'>加入日期</Typography>
                <ListItemText primary={user.joinDate} />
              </ListItem>
              <Divider />
              <ListItem className='flex-col items-start gap-1'>
                <Typography variant='caption' color='text.secondary'>最后活跃</Typography>
                <ListItemText primary={user.lastActive} />
              </ListItem>
              <Divider />
              <ListItem className='flex-col items-start gap-1'>
                <Typography variant='caption' color='text.secondary'>订单统计</Typography>
                <ListItemText
                  primary={
                    <Box className='flex gap-4'>
                      <Typography>订单数: <b>{user.totalOrders}</b></Typography>
                      <Typography>消费额: <b>{user.totalSpent}</b></Typography>
                    </Box>
                  }
                />
              </ListItem>
              {user.tags && user.tags.length > 0 && (
                <>
                  <Divider />
                  <ListItem className='flex-col items-start gap-2'>
                    <Typography variant='caption' color='text.secondary'>标签</Typography>
                    <Box className='flex flex-wrap gap-1'>
                      {user.tags.map((tag, idx) => (
                        <Chip key={idx} label={tag} size='small' variant='outlined' />
                      ))}
                    </Box>
                  </ListItem>
                </>
              )}
              {user.notes && (
                <>
                  <Divider />
                  <ListItem className='flex-col items-start gap-1'>
                    <Typography variant='caption' color='text.secondary'>备注</Typography>
                    <Alert severity='info' className='w-full mt-1'>
                      <Typography variant='body2'>{user.notes}</Typography>
                    </Alert>
                  </ListItem>
                </>
              )}
            </List>
          )}

          {activeTab === 1 && (
            <Box className='text-center py-8'>
              <i className='ri-history-line text-5xl text-textSecondary mb-4' />
              <Typography variant='body1' color='text.secondary'>暂无活动记录</Typography>
            </Box>
          )}

          {activeTab === 2 && (
            <Box className='text-center py-8'>
              <i className='ri-file-list-3-line text-5xl text-textSecondary mb-4' />
              <Typography variant='body1' color='text.secondary'>暂无操作日志</Typography>
            </Box>
          )}
        </Box>

        <Divider className='my-4' />

        <Box className='flex flex-wrap gap-2'>
          {user.status !== 'active' && (
            <Button
              variant='contained'
              color='success'
              size='small'
              startIcon={<i className='ri-play-circle-line' />}
              onClick={() => onStatusChange(user.id, 'active')}
            >
              激活
            </Button>
          )}
          {user.status === 'active' && (
            <Button
              variant='outlined'
              color='warning'
              size='small'
              startIcon={<i className='ri-pause-circle-line' />}
              onClick={() => onStatusChange(user.id, 'inactive')}
            >
              暂停
            </Button>
          )}
          {user.status !== 'archived' && (
            <Button
              variant='outlined'
              color='secondary'
              size='small'
              startIcon={<i className='ri-archive-line' />}
              onClick={() => onArchive(user.id)}
            >
              归档
            </Button>
          )}
          {user.status === 'archived' && (
            <Button
              variant='contained'
              color='primary'
              size='small'
              startIcon={<i className='ri-inbox-unarchive-line' />}
              onClick={() => onStatusChange(user.id, 'active')}
            >
              取消归档
            </Button>
          )}
        </Box>
      </Box>
    </Drawer>
  )
}

// Confirm Dialog Component
const ConfirmDialog = ({ open, title, message, onConfirm, onCancel, confirmText = '确认', cancelText = '取消', confirmColor = 'primary' }) => {
  return (
    <Dialog open={open} onClose={onCancel} maxWidth='xs' fullWidth>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>{cancelText}</Button>
        <Button onClick={onConfirm} color={confirmColor} variant='contained'>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

// Success State Component
const SuccessState = ({ data, onDelete, onStatusChange, onViewDetail, onArchive }) => {
  return (
    <div className='overflow-x-auto'>
      <table className={tableStyles.table}>
        <thead>
          <tr>
            <th>用户</th>
            <th>邮箱</th>
            <th>角色</th>
            <th>状态</th>
            <th>最后活跃</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const statusInfo = USER_STATUS[row.status] || USER_STATUS.active
            return (
              <tr key={row.id}>
                <td className='!plb-1'>
                  <div className='flex items-center gap-3 cursor-pointer hover:opacity-80' onClick={() => onViewDetail(row)}>
                    <Badge
                      overlap='circular'
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                      badgeContent={
                        <Box
                          className='w-2 h-2 rounded-full border border-background-paper'
                          sx={{ backgroundColor: row.status === 'active' ? 'var(--mui-palette-success-main)' : 'var(--mui-palette-text-disabled)' }}
                        />
                      }
                    >
                      <CustomAvatar src={row.avatarSrc} size={34} />
                    </Badge>
                    <div className='flex flex-col'>
                      <Typography color='text.primary' className='font-medium'>
                        {row.name}
                      </Typography>
                      <Typography variant='body2'>{row.username}</Typography>
                    </div>
                  </div>
                </td>
                <td className='!plb-1'>
                  <Typography variant='body2'>{row.email}</Typography>
                </td>
                <td className='!plb-1'>
                  <div className='flex items-center gap-2'>
                    <i className={classnames(row.roleIcon, row.iconClass, 'text-[22px]')} />
                    <Typography color='text.primary' variant='body2'>{row.role}</Typography>
                  </div>
                </td>
                <td className='!pb-1'>
                  <Chip
                    className='capitalize'
                    variant='tonal'
                    color={statusInfo.color === 'default' ? 'default' : statusInfo.color}
                    label={statusInfo.label}
                    size='small'
                    icon={<i className={statusInfo.icon} />}
                  />
                </td>
                <td className='!plb-1'>
                  <Typography variant='body2' color='text.secondary'>{row.lastActive}</Typography>
                </td>
                <td className='!pb-1'>
                  <div className='flex gap-1'>
                    <Tooltip title='查看详情'>
                      <IconButton size='small' color='info' onClick={() => onViewDetail(row)}>
                        <i className='ri-eye-line' />
                      </IconButton>
                    </Tooltip>
                    <OptionMenu
                      iconButtonProps={{ size: 'small' }}
                      options={[
                        { text: '编辑用户', icon: 'ri-edit-line text-primary', menuItemProps: { className: 'gap-2' } },
                        { divider: true },
                        {
                          text: row.status === 'active' ? '暂停账户' : '激活账户',
                          icon: row.status === 'active' ? 'ri-pause-circle-line text-warning' : 'ri-play-circle-line text-success',
                          menuItemProps: {
                            className: 'gap-2',
                            onClick: () => onStatusChange(row.id, row.status === 'active' ? 'inactive' : 'active')
                          }
                        },
                        {
                          text: row.status === 'archived' ? '取消归档' : '归档用户',
                          icon: row.status === 'archived' ? 'ri-inbox-unarchive-line text-info' : 'ri-archive-line text-secondary',
                          menuItemProps: {
                            className: 'gap-2',
                            onClick: () => row.status === 'archived' ? onStatusChange(row.id, 'active') : onArchive(row.id)
                          }
                        },
                        { divider: true },
                        {
                          text: '删除用户',
                          icon: 'ri-delete-bin-line text-error',
                          menuItemProps: {
                            className: 'gap-2',
                            onClick: () => onDelete(row)
                          }
                        }
                      ]}
                    />
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

// Filter Bar Component
const FilterBar = ({ searchTerm, onSearchChange, filters, onFilterChange, onClearFilters, onRefresh }) => {
  return (
    <CardContent className='bg-actionHover/50'>
      <Box className='flex flex-wrap gap-4 items-center'>
        <TextField
          placeholder='搜索用户名、邮箱、姓名...'
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          size='small'
          sx={{ minWidth: 280 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <i className='ri-search-line text-textSecondary' />
              </InputAdornment>
            )
          }}
        />

        <FormControl size='small' sx={{ minWidth: 140 }}>
          <InputLabel>角色</InputLabel>
          <Select
            value={filters.role}
            label='角色'
            onChange={(e) => onFilterChange('role', e.target.value)}
          >
            {ROLES.map((role) => (
              <MenuItem key={role} value={role}>{role === 'All Roles' ? '全部角色' : role}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size='small' sx={{ minWidth: 140 }}>
          <InputLabel>状态</InputLabel>
          <Select
            value={filters.status}
            label='状态'
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            {STATUS_FILTERS.map((status) => {
              const statusInfo = USER_STATUS[status]
              return (
                <MenuItem key={status} value={status}>
                  {status === 'All Status' ? '全部状态' : (
                    <Box className='flex items-center gap-2'>
                      <i className={statusInfo?.icon} />
                      {statusInfo?.label}
                    </Box>
                  )}
                </MenuItem>
              )
            })}
          </Select>
        </FormControl>

        <Box className='flex-1' />

        <Button
          variant='outlined'
          size='small'
          onClick={onClearFilters}
          startIcon={<i className='ri-filter-off-line' />}
        >
          清除筛选
        </Button>

        <Button
          variant='outlined'
          size='small'
          onClick={onRefresh}
          startIcon={<i className='ri-refresh-line' />}
        >
          刷新
        </Button>
      </Box>
    </CardContent>
  )
}

// Stats Bar Component
const StatsBar = ({ stats, onTabChange, activeTab }) => {
  return (
    <CardContent className='pb-0'>
      <Box className='flex flex-wrap gap-4 items-center'>
        <Typography variant='subtitle2' className='font-medium'>用户统计:</Typography>
        <Tabs value={activeTab} onChange={(e, v) => onTabChange(v)} variant='scrollable' scrollButtons='auto'>
          <Tab
            label={
              <Box className='flex items-center gap-2'>
                <i className='ri-user-line' />
                全部
                <Chip label={stats.total} size='small' variant='outlined' />
              </Box>
            }
            value='all'
          />
          <Tab
            label={
              <Box className='flex items-center gap-2'>
                <i className='ri-checkbox-circle-line text-success' />
                活跃
                <Chip label={stats.active} size='small' variant='outlined' color='success' />
              </Box>
            }
            value='active'
          />
          <Tab
            label={
              <Box className='flex items-center gap-2'>
                <i className='ri-time-line text-warning' />
                待处理
                <Chip label={stats.pending} size='small' variant='outlined' color='warning' />
              </Box>
            }
            value='pending'
          />
          <Tab
            label={
              <Box className='flex items-center gap-2'>
                <i className='ri-pause-circle-line text-textSecondary' />
                已暂停
                <Chip label={stats.inactive} size='small' variant='outlined' />
              </Box>
            }
            value='inactive'
          />
          <Tab
            label={
              <Box className='flex items-center gap-2'>
                <i className='ri-archive-line text-textSecondary' />
                已归档
                <Chip label={stats.archived} size='small' variant='outlined' />
              </Box>
            }
            value='archived'
          />
        </Tabs>
      </Box>
    </CardContent>
  )
}

// Main Component
const Table = () => {
  const [status, setStatus] = useState(STATUS.SUCCESS)
  const [data, setData] = useState(rowsData)
  const [filteredData, setFilteredData] = useState(rowsData)
  const [errorType, setErrorType] = useState('network')
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    role: 'All Roles',
    status: 'All Status'
  })
  const [activeTab, setActiveTab] = useState('all')
  const [selectedUser, setSelectedUser] = useState(null)
  const [detailDrawerOpen, setDetailDrawerOpen] = useState(false)
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    title: '',
    message: '',
    onConfirm: null,
    confirmColor: 'primary'
  })
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  })

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity })
  }, [])

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar(prev => ({ ...prev, open: false }))
  }, [])

  const stats = {
    total: data.length,
    active: data.filter(d => d.status === 'active').length,
    pending: data.filter(d => d.status === 'pending').length,
    inactive: data.filter(d => d.status === 'inactive').length,
    archived: data.filter(d => d.status === 'archived').length
  }

  const applyFilters = useCallback((currentData, currentSearch, currentFilters, currentTab) => {
    let result = [...currentData]

    if (currentSearch) {
      const searchLower = currentSearch.toLowerCase()
      result = result.filter(item =>
        item.name.toLowerCase().includes(searchLower) ||
        item.username.toLowerCase().includes(searchLower) ||
        item.email.toLowerCase().includes(searchLower)
      )
    }

    if (currentFilters.role !== 'All Roles') {
      result = result.filter(item => item.role === currentFilters.role)
    }

    if (currentFilters.status !== 'All Status') {
      result = result.filter(item => item.status === currentFilters.status)
    }

    if (currentTab !== 'all') {
      result = result.filter(item => item.status === currentTab)
    }

    return result
  }, [])

  useEffect(() => {
    const result = applyFilters(data, searchTerm, filters, activeTab)
    setFilteredData(result)
  }, [data, searchTerm, filters, activeTab, applyFilters])

  const fetchData = useCallback(() => {
    setStatus(STATUS.LOADING)

    setTimeout(() => {
      setData(rowsData)
      setStatus(STATUS.SUCCESS)
      showSnackbar('数据加载成功！', 'success')
    }, 1500)
  }, [showSnackbar])

  const handleSearchChange = useCallback((value) => {
    setSearchTerm(value)
  }, [])

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }, [])

  const handleClearFilters = useCallback(() => {
    setSearchTerm('')
    setFilters({ role: 'All Roles', status: 'All Status' })
    setActiveTab('all')
    showSnackbar('已清除所有筛选条件', 'info')
  }, [showSnackbar])

  const handleTabChange = useCallback((_, newValue) => {
    setActiveTab(newValue)
  }, [])

  const handleViewDetail = useCallback((user) => {
    setSelectedUser(user)
    setDetailDrawerOpen(true)
  }, [])

  const handleCloseDetailDrawer = useCallback(() => {
    setDetailDrawerOpen(false)
    setTimeout(() => setSelectedUser(null), 300)
  }, [])

  const handleStatusChange = useCallback((userId, newStatus) => {
    const user = data.find(d => d.id === userId)
    if (!user) return

    const statusInfo = USER_STATUS[newStatus]
    const message = newStatus === 'active'
      ? `已激活用户：${user.name}`
      : newStatus === 'inactive'
        ? `已暂停用户：${user.name}`
        : `已将用户 ${user.name} 状态更新为 ${statusInfo?.label || newStatus}`

    setConfirmDialog({
      open: true,
      title: newStatus === 'active' ? '确认激活' : '确认暂停',
      message: newStatus === 'active'
        ? `确定要激活用户 "${user.name}" 吗？`
        : `确定要暂停用户 "${user.name}" 吗？暂停后该用户将无法正常登录。`,
      confirmColor: newStatus === 'active' ? 'success' : 'warning',
      onConfirm: () => {
        setData(prev => prev.map(item =>
          item.id === userId ? { ...item, status: newStatus } : item
        ))
        showSnackbar(message, 'success')
        setConfirmDialog(prev => ({ ...prev, open: false }))
        if (selectedUser?.id === userId) {
          setSelectedUser(prev => prev ? { ...prev, status: newStatus } : null)
        }
      }
    })
  }, [data, selectedUser, showSnackbar])

  const handleArchive = useCallback((userId) => {
    const user = data.find(d => d.id === userId)
    if (!user) return

    setConfirmDialog({
      open: true,
      title: '确认归档',
      message: `确定要归档用户 "${user.name}" 吗？归档后该用户将移至归档列表，仍可随时恢复。`,
      confirmColor: 'secondary',
      onConfirm: () => {
        setData(prev => prev.map(item =>
          item.id === userId ? { ...item, status: 'archived' } : item
        ))
        showSnackbar(`已归档用户：${user.name}`, 'success')
        setConfirmDialog(prev => ({ ...prev, open: false }))
        if (selectedUser?.id === userId) {
          setSelectedUser(prev => prev ? { ...prev, status: 'archived' } : null)
        }
      }
    })
  }, [data, selectedUser, showSnackbar])

  const handleDelete = useCallback((user) => {
    setConfirmDialog({
      open: true,
      title: '确认删除',
      message: `确定要删除用户 "${user.name}" 吗？此操作不可撤销。`,
      confirmColor: 'error',
      onConfirm: () => {
        setStatus(STATUS.LOADING)
        setTimeout(() => {
          const newData = data.filter(item => item.id !== user.id)
          setData(newData)

          if (newData.length === 0) {
            setStatus(STATUS.EMPTY)
            showSnackbar(`已删除用户：${user.name}，当前无数据`, 'success')
          } else {
            setStatus(STATUS.SUCCESS)
            showSnackbar(`已成功删除用户：${user.name}`, 'success')
          }
          setConfirmDialog(prev => ({ ...prev, open: false }))
          if (selectedUser?.id === user.id) {
            handleCloseDetailDrawer()
          }
        }, 600)
      }
    })
  }, [data, selectedUser, showSnackbar, handleCloseDetailDrawer])

  const handleRetry = useCallback(() => {
    fetchData()
  }, [fetchData])

  const renderContent = () => {
    switch (status) {
      case STATUS.LOADING:
        return <TableSkeleton />
      case STATUS.SUCCESS:
        if (filteredData.length === 0) {
          return (
            <EmptyState
              searchTerm={searchTerm}
              filters={filters}
              onClearFilters={handleClearFilters}
              onRefresh={fetchData}
            />
          )
        }
        return (
          <SuccessState
            data={filteredData}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
            onViewDetail={handleViewDetail}
            onArchive={handleArchive}
          />
        )
      case STATUS.EMPTY:
        return (
          <EmptyState
            searchTerm={searchTerm}
            filters={filters}
            onClearFilters={handleClearFilters}
            onRefresh={fetchData}
          />
        )
      case STATUS.ERROR:
        return <ErrorState error={errorType} onRetry={handleRetry} />
      default:
        return null
    }
  }

  return (
    <>
      <Card>
        <CardHeader
          title={
            <Box className='flex items-center gap-2'>
              <i className='ri-group-line text-primary text-2xl' />
              <Typography variant='h5'>用户管理</Typography>
            </Box>
          }
          subheader={
            <Typography variant='body2' color='text.secondary'>
              管理系统中的所有用户账户，支持搜索、筛选和批量操作
            </Typography>
          }
          action={
            <Button variant='contained' startIcon={<i className='ri-user-add-line' />}>
              添加用户
            </Button>
          }
        />
        <Divider />
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          onRefresh={fetchData}
        />
        <Divider />
        <StatsBar
          stats={stats}
          onTabChange={handleTabChange}
          activeTab={activeTab}
        />
        {status === STATUS.SUCCESS && (
          <>
            <Divider />
            <CardContent className='py-2'>
              <Typography variant='caption' color='text.secondary'>
                共 {filteredData.length} 条记录
                {(searchTerm || filters.role !== 'All Roles' || filters.status !== 'All Status' || activeTab !== 'all') &&
                  ` (已筛选，原数据 ${data.length} 条)`
                }
              </Typography>
            </CardContent>
          </>
        )}
        {renderContent()}
      </Card>

      <UserDetailDrawer
        user={selectedUser}
        open={detailDrawerOpen}
        onClose={handleCloseDetailDrawer}
        onStatusChange={handleStatusChange}
        onArchive={handleArchive}
      />

      <ConfirmDialog
        open={confirmDialog.open}
        title={confirmDialog.title}
        message={confirmDialog.message}
        confirmColor={confirmDialog.confirmColor}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog(prev => ({ ...prev, open: false }))}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant='filled'
          sx={{ width: '100%' }}
        >
          <Box className='flex items-center gap-2'>
            <i className={`ri-${snackbar.severity === 'success' ? 'check' : snackbar.severity === 'error' ? 'close' : 'information'}-circle-line`} />
            {snackbar.message}
          </Box>
        </Alert>
      </Snackbar>
    </>
  )
}

export default Table
