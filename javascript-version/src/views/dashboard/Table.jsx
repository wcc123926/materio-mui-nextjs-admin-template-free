'use client'

// MUI Imports
import { useState, useEffect, useCallback, useMemo } from 'react'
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
import Drawer from '@mui/material/Drawer'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Grid from '@mui/material/Grid'
import Avatar from '@mui/material/Avatar'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import ListItemIcon from '@mui/material/ListItemIcon'
import Badge from '@mui/material/Badge'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import Fade from '@mui/material/Fade'

// Third-party Imports
import classnames from 'classnames'

// Components Imports
import CustomAvatar from '@core/components/mui/Avatar'

// Styles Imports
import tableStyles from '@core/styles/table.module.css'

// Mock Data - 扩展为更完整的业务数据
const initialRowsData = [
  {
    id: 1,
    avatarSrc: '/images/avatars/1.png',
    name: 'Jordan Stevenson',
    username: '@amiccoo',
    email: 'Jacinthe_Blick@hotmail.com',
    phone: '+1 (555) 123-4567',
    iconClass: 'text-primary',
    roleIcon: 'ri-vip-crown-line',
    role: 'Admin',
    status: 'pending',
    department: '技术部',
    joinDate: '2023-01-15',
    lastActive: '2024-04-18 14:30',
    description: '负责系统整体架构设计和技术选型，具有10年以上开发经验。',
    tags: ['高级', '核心成员', '技术专家'],
    processed: false,
    archived: false
  },
  {
    id: 2,
    avatarSrc: '/images/avatars/2.png',
    name: 'Richard Payne',
    username: '@brossiter15',
    email: 'Jaylon_Bartell3@gmail.com',
    phone: '+1 (555) 234-5678',
    iconClass: 'text-warning',
    roleIcon: 'ri-edit-box-line',
    role: 'Editor',
    status: 'active',
    department: '内容部',
    joinDate: '2023-03-20',
    lastActive: '2024-04-19 09:15',
    description: '负责内容审核和编辑工作，对内容质量把控严格。',
    tags: ['内容审核', '编辑'],
    processed: true,
    archived: false
  },
  {
    id: 3,
    avatarSrc: '/images/avatars/3.png',
    name: 'Jennifer Summers',
    username: '@jsbemblinf',
    email: 'Tristin_Johnson@gmail.com',
    phone: '+1 (555) 345-6789',
    iconClass: 'text-error',
    roleIcon: 'ri-computer-line',
    role: 'Author',
    status: 'active',
    department: '创作部',
    joinDate: '2023-05-10',
    lastActive: '2024-04-18 16:45',
    description: '资深内容创作者，擅长撰写技术文章和教程。',
    tags: ['创作者', '技术写作'],
    processed: false,
    archived: false
  },
  {
    id: 4,
    avatarSrc: '/images/avatars/4.png',
    name: 'Mr. Justin Richardson',
    username: '@justin45',
    email: 'Toney21@yahoo.com',
    phone: '+1 (555) 456-7890',
    iconClass: 'text-warning',
    roleIcon: 'ri-edit-box-line',
    role: 'Editor',
    status: 'pending',
    department: '内容部',
    joinDate: '2023-07-22',
    lastActive: '2024-04-17 11:20',
    description: '新加入的编辑人员，正在熟悉工作流程。',
    tags: ['新人', '培训中'],
    processed: false,
    archived: false
  },
  {
    id: 5,
    avatarSrc: '/images/avatars/5.png',
    name: 'Nicholas Tanner',
    username: '@tannernic',
    email: 'Hunter_Kuhic68@hotmail.com',
    phone: '+1 (555) 567-8901',
    iconClass: 'text-info',
    roleIcon: 'ri-pie-chart-2-line',
    role: 'Maintainer',
    status: 'active',
    department: '运维部',
    joinDate: '2022-11-05',
    lastActive: '2024-04-19 08:30',
    description: '负责系统维护和监控，确保服务稳定运行。',
    tags: ['运维', '监控', 'DevOps'],
    processed: true,
    archived: false
  },
  {
    id: 6,
    avatarSrc: '/images/avatars/6.png',
    name: 'Crystal Mays',
    username: '@crystal99',
    email: 'Norene_Bins@yahoo.com',
    phone: '+1 (555) 678-9012',
    iconClass: 'text-warning',
    roleIcon: 'ri-edit-box-line',
    role: 'Editor',
    status: 'pending',
    department: '内容部',
    joinDate: '2024-01-08',
    lastActive: '2024-04-16 15:00',
    description: '待审核的编辑申请，需要管理员确认权限。',
    tags: ['待审核'],
    processed: false,
    archived: false
  },
  {
    id: 7,
    avatarSrc: '/images/avatars/7.png',
    name: 'Mary Garcia',
    username: '@marygarcia4',
    email: 'Emmitt.Walker14@hotmail.com',
    phone: '+1 (555) 789-0123',
    iconClass: 'text-info',
    roleIcon: 'ri-pie-chart-2-line',
    role: 'Maintainer',
    status: 'inactive',
    department: '运维部',
    joinDate: '2023-02-14',
    lastActive: '2024-03-10 10:00',
    description: '已离职的运维人员，账号已停用。',
    tags: ['已离职'],
    processed: true,
    archived: false
  },
  {
    id: 8,
    avatarSrc: '/images/avatars/8.png',
    name: 'Megan Roberts',
    username: '@megan78',
    email: 'Patrick.Howe73@gmail.com',
    phone: '+1 (555) 890-1234',
    iconClass: 'text-success',
    roleIcon: 'ri-user-3-line',
    role: 'Subscriber',
    status: 'active',
    department: '用户组',
    joinDate: '2024-02-28',
    lastActive: '2024-04-19 07:45',
    description: '普通订阅用户，拥有基础访问权限。',
    tags: ['普通用户'],
    processed: false,
    archived: false
  }
]

// Status Types
const STATUS = {
  LOADING: 'loading',
  SUCCESS: 'success',
  EMPTY: 'empty',
  ERROR: 'error',
  FILTER_EMPTY: 'filter_empty'
}

// 状态配置
const STATUS_CONFIG = {
  pending: { label: '待处理', color: 'warning', icon: 'ri-time-line' },
  active: { label: '活跃', color: 'success', icon: 'ri-checkbox-circle-line' },
  inactive: { label: '已停用', color: 'secondary', icon: 'ri-close-circle-line' }
}

// 角色配置
const ROLE_CONFIG = {
  Admin: { label: '管理员', icon: 'ri-vip-crown-line', color: 'text-primary' },
  Editor: { label: '编辑', icon: 'ri-edit-box-line', color: 'text-warning' },
  Author: { label: '作者', icon: 'ri-computer-line', color: 'text-error' },
  Maintainer: { label: '维护者', icon: 'ri-pie-chart-2-line', color: 'text-info' },
  Subscriber: { label: '订阅者', icon: 'ri-user-3-line', color: 'text-success' }
}

// 部门列表
const DEPARTMENTS = ['全部部门', '技术部', '内容部', '创作部', '运维部', '用户组']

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
            <th><Skeleton variant='text' width={60} /></th>
            <th><Skeleton variant='text' width={80} /></th>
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
              <td className='!pb-1'>
                <Skeleton variant='text' width={60} />
              </td>
              <td className='!pb-1'>
                <div className='flex gap-1'>
                  <Skeleton variant='circular' width={32} height={32} />
                  <Skeleton variant='circular' width={32} height={32} />
                  <Skeleton variant='circular' width={32} height={32} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// 筛选搜索栏组件
const FilterBar = ({
  searchText,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  roleFilter,
  onRoleFilterChange,
  departmentFilter,
  onDepartmentFilterChange,
  onClearFilters,
  hasActiveFilters,
  filterCount
}) => {
  return (
    <CardContent className='bg-actionHover'>
      <Grid container spacing={3} alignItems='center'>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            size='small'
            placeholder='搜索姓名、邮箱、用户名...'
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <i className='ri-search-line text-textSecondary' />
                </InputAdornment>
              ),
              endAdornment: searchText ? (
                <InputAdornment position='end'>
                  <IconButton size='small' onClick={() => onSearchChange('')}>
                    <i className='ri-close-line text-xs' />
                  </IconButton>
                </InputAdornment>
              ) : null
            }}
          />
        </Grid>
        
        <Grid item xs={6} sm={3} md={2}>
          <FormControl fullWidth size='small'>
            <InputLabel>状态</InputLabel>
            <Select
              value={statusFilter}
              label='状态'
              onChange={(e) => onStatusFilterChange(e.target.value)}
            >
              <MenuItem value='all'>全部状态</MenuItem>
              <MenuItem value='pending'>待处理</MenuItem>
              <MenuItem value='active'>活跃</MenuItem>
              <MenuItem value='inactive'>已停用</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        
        <Grid item xs={6} sm={3} md={2}>
          <FormControl fullWidth size='small'>
            <InputLabel>角色</InputLabel>
            <Select
              value={roleFilter}
              label='角色'
              onChange={(e) => onRoleFilterChange(e.target.value)}
            >
              <MenuItem value='all'>全部角色</MenuItem>
              {Object.entries(ROLE_CONFIG).map(([key, config]) => (
                <MenuItem key={key} value={key}>{config.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        
        <Grid item xs={6} sm={3} md={2}>
          <FormControl fullWidth size='small'>
            <InputLabel>部门</InputLabel>
            <Select
              value={departmentFilter}
              label='部门'
              onChange={(e) => onDepartmentFilterChange(e.target.value)}
            >
              {DEPARTMENTS.map((dept) => (
                <MenuItem key={dept} value={dept === '全部部门' ? 'all' : dept}>
                  {dept}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        
        <Grid item xs={6} sm={12} md={3} className='flex items-center gap-2'>
          {hasActiveFilters && (
            <Badge badgeContent={filterCount} color='primary'>
              <Button
                variant='outlined'
                size='small'
                color='secondary'
                onClick={onClearFilters}
                startIcon={<i className='ri-filter-off-line' />}
              >
                清除筛选
              </Button>
            </Badge>
          )}
          <Button
            variant='contained'
            size='small'
            startIcon={<i className='ri-refresh-line' />}
            onClick={() => window.location.reload()}
          >
            刷新
          </Button>
        </Grid>
      </Grid>
    </CardContent>
  )
}

// 空数据状态组件
const EmptyState = ({ onRefresh, message, title, showAddButton = false }) => {
  return (
    <CardContent className='flex flex-col items-center justify-center py-16'>
      <Box className='mb-6'>
        <i className='ri-inbox-line text-6xl text-textSecondary' />
      </Box>
      <Typography variant='h6' className='mb-2 font-medium text-textPrimary'>
        {title || '暂无数据'}
      </Typography>
      <Typography variant='body2' className='mb-6 text-center text-textSecondary max-w-md'>
        {message || '当前没有任何用户数据。您可以添加新用户或刷新页面重新加载数据。'}
      </Typography>
      <Box className='flex gap-3'>
        <Button variant='contained' color='primary' onClick={onRefresh}>
          <i className='ri-refresh-line mr-2' />
          刷新数据
        </Button>
        {showAddButton && (
          <Button variant='outlined' color='secondary'>
            <i className='ri-add-line mr-2' />
            添加用户
          </Button>
        )}
      </Box>
    </CardContent>
  )
}

// 筛选后无结果状态组件
const FilterEmptyState = ({ onClearFilters, filters }) => {
  return (
    <CardContent className='flex flex-col items-center justify-center py-16'>
      <Box className='mb-6'>
        <i className='ri-search-line text-6xl text-textSecondary' />
      </Box>
      <Typography variant='h6' className='mb-2 font-medium text-textPrimary'>
        未找到匹配结果
      </Typography>
      <Typography variant='body2' className='mb-4 text-center text-textSecondary max-w-md'>
        当前筛选条件下没有找到匹配的数据。请尝试调整筛选条件。
      </Typography>
      {filters && (
        <Box className='mb-6 flex flex-wrap gap-2 justify-center max-w-md'>
          <Typography variant='caption' className='text-textSecondary w-full text-center mb-2'>
            当前筛选条件：
          </Typography>
          {filters.map((filter, index) => (
            <Chip
              key={index}
              label={filter}
              size='small'
              variant='outlined'
              color='primary'
            />
          ))}
        </Box>
      )}
      <Button variant='contained' color='primary' onClick={onClearFilters}>
        <i className='ri-filter-off-line mr-2' />
        清除所有筛选
      </Button>
    </CardContent>
  )
}

// 错误状态组件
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
        {error === 'network' && (
          <Typography variant='caption' className='block mt-1'>
            提示：请检查您的 Wi-Fi 或移动数据连接
          </Typography>
        )}
        {error === 'timeout' && (
          <Typography variant='caption' className='block mt-1'>
            提示：您的网络可能较慢，请稍后重试
          </Typography>
        )}
      </Alert>
      <Box className='flex gap-3'>
        <Button variant='contained' color='primary' onClick={onRetry}>
          <i className='ri-refresh-line mr-2' />
          重新加载
        </Button>
        {error === 'unauthorized' && (
          <Button variant='outlined' color='secondary'>
            <i className='ri-login-box-line mr-2' />
            重新登录
          </Button>
        )}
      </Box>
    </CardContent>
  )
}

// 详情抽屉组件
const DetailDrawer = ({
  open,
  onClose,
  data,
  onStatusChange,
  onMarkProcessed,
  onArchive,
  onDelete
}) => {
  if (!data) return null

  const statusConfig = STATUS_CONFIG[data.status]
  const roleConfig = ROLE_CONFIG[data.role]

  return (
    <Drawer
      anchor='right'
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { width: { xs: '100%', sm: 450, md: 500 } }
      }}
    >
      <CardHeader
        title={
          <Box className='flex items-center gap-3'>
            <CustomAvatar src={data.avatarSrc} size={48} />
            <div>
              <Typography variant='h6' className='font-medium'>
                {data.name}
              </Typography>
              <Typography variant='body2' color='text.secondary'>
                {data.username}
              </Typography>
            </div>
          </Box>
        }
        action={
          <IconButton onClick={onClose}>
            <i className='ri-close-line' />
          </IconButton>
        }
      />
      
      <Divider />
      
      <CardContent className='overflow-y-auto'>
        {/* 状态和标签 */}
        <Box className='mb-6'>
          <Box className='flex flex-wrap gap-2 mb-3'>
            <Chip
              icon={<i className={statusConfig.icon} />}
              label={statusConfig.label}
              color={statusConfig.color}
              variant='filled'
              size='small'
            />
            <Chip
              icon={<i className={roleConfig.icon} />}
              label={roleConfig.label}
              variant='outlined'
              size='small'
            />
            {data.processed && (
              <Chip
                icon={<i className='ri-check-double-line' />}
                label='已处理'
                color='success'
                variant='tonal'
                size='small'
              />
            )}
            {data.archived && (
              <Chip
                icon={<i className='ri-archive-line' />}
                label='已归档'
                color='secondary'
                variant='tonal'
                size='small'
              />
            )}
          </Box>
          {data.tags && data.tags.length > 0 && (
            <Box className='flex flex-wrap gap-1'>
              {data.tags.map((tag, index) => (
                <Chip key={index} label={tag} size='small' variant='outlined' />
              ))}
            </Box>
          )}
        </Box>
        
        {/* 基本信息 */}
        <Typography variant='subtitle2' className='mb-3 font-medium text-textPrimary'>
          <i className='ri-information-line mr-2' />
          基本信息
        </Typography>
        <List dense disablePadding className='mb-6'>
          <ListItem>
            <ListItemIcon>
              <i className='ri-mail-line text-textSecondary' />
            </ListItemIcon>
            <ListItemText primary='邮箱' secondary={data.email} />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <i className='ri-phone-line text-textSecondary' />
            </ListItemIcon>
            <ListItemText primary='电话' secondary={data.phone} />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <i className='ri-building-line text-textSecondary' />
            </ListItemIcon>
            <ListItemText primary='部门' secondary={data.department} />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <i className='ri-calendar-line text-textSecondary' />
            </ListItemIcon>
            <ListItemText primary='入职日期' secondary={data.joinDate} />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <i className='ri-time-line text-textSecondary' />
            </ListItemIcon>
            <ListItemText primary='最后活跃' secondary={data.lastActive} />
          </ListItem>
        </List>
        
        {/* 描述 */}
        <Typography variant='subtitle2' className='mb-3 font-medium text-textPrimary'>
          <i className='ri-file-text-line mr-2' />
          描述
        </Typography>
        <Typography variant='body2' className='text-textSecondary mb-6 p-3 bg-actionHover rounded'>
          {data.description}
        </Typography>
        
        {/* 操作按钮 */}
        <Typography variant='subtitle2' className='mb-3 font-medium text-textPrimary'>
          <i className='ri-settings-3-line mr-2' />
          快捷操作
        </Typography>
        <Grid container spacing={2}>
          {/* 状态切换 */}
          {data.status !== 'active' && (
            <Grid item xs={6}>
              <Button
                fullWidth
                variant='outlined'
                size='small'
                color='success'
                startIcon={<i className='ri-checkbox-circle-line' />}
                onClick={() => onStatusChange(data.id, 'active')}
              >
                设为活跃
              </Button>
            </Grid>
          )}
          {data.status !== 'pending' && (
            <Grid item xs={6}>
              <Button
                fullWidth
                variant='outlined'
                size='small'
                color='warning'
                startIcon={<i className='ri-time-line' />}
                onClick={() => onStatusChange(data.id, 'pending')}
              >
                设为待处理
              </Button>
            </Grid>
          )}
          {data.status !== 'inactive' && (
            <Grid item xs={6}>
              <Button
                fullWidth
                variant='outlined'
                size='small'
                color='secondary'
                startIcon={<i className='ri-close-circle-line' />}
                onClick={() => onStatusChange(data.id, 'inactive')}
              >
                停用账号
              </Button>
            </Grid>
          )}
          
          {/* 标记处理 */}
          {!data.processed && (
            <Grid item xs={6}>
              <Button
                fullWidth
                variant='contained'
                size='small'
                color='primary'
                startIcon={<i className='ri-check-double-line' />}
                onClick={() => onMarkProcessed(data.id)}
              >
                标记已处理
              </Button>
            </Grid>
          )}
          
          {/* 归档 */}
          {!data.archived && (
            <Grid item xs={6}>
              <Button
                fullWidth
                variant='outlined'
                size='small'
                color='info'
                startIcon={<i className='ri-archive-line' />}
                onClick={() => onArchive(data.id)}
              >
                归档
              </Button>
            </Grid>
          )}
          
          {/* 删除 */}
          <Grid item xs={6}>
            <Button
              fullWidth
              variant='outlined'
              size='small'
              color='error'
              startIcon={<i className='ri-delete-bin-line' />}
              onClick={() => onDelete(data.id)}
            >
              删除
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Drawer>
  )
}

// 确认对话框组件
const ConfirmDialog = ({
  open,
  title,
  message,
  confirmText,
  cancelText,
  confirmColor,
  onConfirm,
  onCancel
}) => {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth='xs'
      fullWidth
      TransitionComponent={Fade}
    >
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions className='px-6 pb-6'>
        <Button onClick={onCancel} variant='outlined' color='secondary'>
          {cancelText || '取消'}
        </Button>
        <Button onClick={onConfirm} variant='contained' color={confirmColor || 'primary'}>
          {confirmText || '确认'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

// 数据表格组件
const SuccessState = ({
  data,
  onViewDetail,
  onStatusChange,
  onMarkProcessed,
  onArchive,
  onDelete,
  selectedId
}) => {
  return (
    <div className='overflow-x-auto'>
      <table className={tableStyles.table}>
        <thead>
          <tr>
            <th>用户信息</th>
            <th>邮箱</th>
            <th>角色</th>
            <th>状态</th>
            <th>部门</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              className={classnames('cursor-pointer transition-colors', {
                'bg-actionHover': selectedId === row.id
              })}
              onClick={() => onViewDetail(row)}
            >
              <td className='!plb-1'>
                <div className='flex items-center gap-3'>
                  <Badge
                    variant='dot'
                    color={row.status === 'active' ? 'success' : row.status === 'pending' ? 'warning' : 'error'}
                    invisible={row.status === 'inactive'}
                  >
                    <CustomAvatar src={row.avatarSrc} size={34} />
                  </Badge>
                  <div className='flex flex-col'>
                    <Typography color='text.primary' className='font-medium'>
                      {row.name}
                      {row.processed && (
                        <i className='ri-check-double-line text-success ml-1 text-sm' title='已处理' />
                      )}
                      {row.archived && (
                        <i className='ri-archive-line text-textSecondary ml-1 text-sm' title='已归档' />
                      )}
                    </Typography>
                    <Typography variant='body2'>{row.username}</Typography>
                  </div>
                </div>
              </td>
              <td className='!plb-1'>
                <Typography variant='body2'>{row.email}</Typography>
              </td>
              <td className='!plb-1'>
                <div className='flex gap-2 items-center'>
                  <i className={classnames(ROLE_CONFIG[row.role].icon, ROLE_CONFIG[row.role].color, 'text-[22px]')} />
                  <Typography variant='body2'>{ROLE_CONFIG[row.role].label}</Typography>
                </div>
              </td>
              <td className='!pb-1'>
                <Chip
                  className='capitalize'
                  variant='tonal'
                  color={STATUS_CONFIG[row.status].color}
                  label={STATUS_CONFIG[row.status].label}
                  size='small'
                  icon={<i className={STATUS_CONFIG[row.status].icon} />}
                />
              </td>
              <td className='!pb-1'>
                <Typography variant='body2'>{row.department}</Typography>
              </td>
              <td className='!pb-1' onClick={(e) => e.stopPropagation()}>
                <div className='flex gap-1'>
                  <Tooltip title='查看详情'>
                    <IconButton
                      size='small'
                      color={selectedId === row.id ? 'primary' : 'info'}
                      onClick={() => onViewDetail(row)}
                    >
                      <i className='ri-eye-line' />
                    </IconButton>
                  </Tooltip>
                  
                  {!row.processed && (
                    <Tooltip title='标记已处理'>
                      <IconButton
                        size='small'
                        color='success'
                        onClick={() => onMarkProcessed(row.id)}
                      >
                        <i className='ri-check-double-line' />
                      </IconButton>
                    </Tooltip>
                  )}
                  
                  <Tooltip title='切换状态'>
                    <IconButton
                      size='small'
                      color='primary'
                      onClick={() => {
                        const nextStatus = row.status === 'active' ? 'pending' :
                                           row.status === 'pending' ? 'inactive' : 'active'
                        onStatusChange(row.id, nextStatus)
                      }}
                    >
                      <i className='ri-refresh-line' />
                    </IconButton>
                  </Tooltip>
                  
                  {!row.archived && (
                    <Tooltip title='归档'>
                      <IconButton
                        size='small'
                        color='secondary'
                        onClick={() => onArchive(row.id)}
                      >
                        <i className='ri-archive-line' />
                      </IconButton>
                    </Tooltip>
                  )}
                  
                  <Tooltip title='删除'>
                    <IconButton
                      size='small'
                      color='error'
                      onClick={() => onDelete(row.id)}
                    >
                      <i className='ri-delete-bin-line' />
                    </IconButton>
                  </Tooltip>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Main Component
const Table = () => {
  // 基础状态
  const [status, setStatus] = useState(STATUS.SUCCESS)
  const [data, setData] = useState(initialRowsData)
  const [errorType, setErrorType] = useState('network')
  
  // 筛选状态
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [roleFilter, setRoleFilter] = useState('all')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  
  // 详情抽屉状态
  const [detailOpen, setDetailOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  
  // 确认对话框状态
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    title: '',
    message: '',
    confirmText: '',
    confirmColor: 'primary',
    onConfirm: null
  })
  
  // 提示框状态
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  })

  // 显示提示框
  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity })
  }, [])

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar(prev => ({ ...prev, open: false }))
  }, [])

  // 计算筛选后的数据
  const filteredData = useMemo(() => {
    return data.filter(item => {
      // 搜索文本匹配
      if (searchText) {
        const searchLower = searchText.toLowerCase()
        const matchesSearch = 
          item.name.toLowerCase().includes(searchLower) ||
          item.email.toLowerCase().includes(searchLower) ||
          item.username.toLowerCase().includes(searchLower) ||
          item.department.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }
      
      // 状态筛选
      if (statusFilter !== 'all' && item.status !== statusFilter) return false
      
      // 角色筛选
      if (roleFilter !== 'all' && item.role !== roleFilter) return false
      
      // 部门筛选
      if (departmentFilter !== 'all' && item.department !== departmentFilter) return false
      
      return true
    })
  }, [data, searchText, statusFilter, roleFilter, departmentFilter])

  // 计算活跃筛选数量
  const activeFilterCount = useMemo(() => {
    let count = 0
    if (searchText) count++
    if (statusFilter !== 'all') count++
    if (roleFilter !== 'all') count++
    if (departmentFilter !== 'all') count++
    return count
  }, [searchText, statusFilter, roleFilter, departmentFilter])

  // 获取当前筛选条件描述
  const currentFilters = useMemo(() => {
    const filters = []
    if (searchText) filters.push(`搜索: "${searchText}"`)
    if (statusFilter !== 'all') filters.push(`状态: ${STATUS_CONFIG[statusFilter]?.label || statusFilter}`)
    if (roleFilter !== 'all') filters.push(`角色: ${ROLE_CONFIG[roleFilter]?.label || roleFilter}`)
    if (departmentFilter !== 'all') filters.push(`部门: ${departmentFilter}`)
    return filters
  }, [searchText, statusFilter, roleFilter, departmentFilter])

  // 清除所有筛选
  const handleClearFilters = useCallback(() => {
    setSearchText('')
    setStatusFilter('all')
    setRoleFilter('all')
    setDepartmentFilter('all')
    showSnackbar('已清除所有筛选条件', 'info')
  }, [showSnackbar])

  // 模拟加载数据
  const fetchData = useCallback(() => {
    setStatus(STATUS.LOADING)
    
    setTimeout(() => {
      setData(initialRowsData)
      setStatus(STATUS.SUCCESS)
      showSnackbar('数据加载成功！', 'success')
    }, 1500)
  }, [showSnackbar])

  // 查看详情
  const handleViewDetail = useCallback((item) => {
    setSelectedItem(item)
    setDetailOpen(true)
  }, [])

  // 关闭详情
  const handleCloseDetail = useCallback(() => {
    setDetailOpen(false)
    // 延迟清除选中项，让抽屉有时间关闭动画
    setTimeout(() => {
      setSelectedItem(null)
    }, 300)
  }, [])

  // 切换状态
  const handleStatusChange = useCallback((id, newStatus) => {
    const item = data.find(d => d.id === id)
    if (!item) return
    
    setConfirmDialog({
      open: true,
      title: '确认更改状态',
      message: `确定要将用户 "${item.name}" 的状态从 "${STATUS_CONFIG[item.status].label}" 更改为 "${STATUS_CONFIG[newStatus].label}" 吗？`,
      confirmText: '确认更改',
      confirmColor: 'primary',
      onConfirm: () => {
        setData(prev => prev.map(d => 
          d.id === id ? { ...d, status: newStatus } : d
        ))
        showSnackbar(`已将 "${item.name}" 的状态更改为 "${STATUS_CONFIG[newStatus].label}"`, 'success')
        setConfirmDialog(prev => ({ ...prev, open: false }))
        
        // 更新选中项（如果正在查看详情）
        if (selectedItem && selectedItem.id === id) {
          setSelectedItem(prev => prev ? { ...prev, status: newStatus } : null)
        }
      }
    })
  }, [data, selectedItem, showSnackbar])

  // 标记已处理
  const handleMarkProcessed = useCallback((id) => {
    const item = data.find(d => d.id === id)
    if (!item) return
    
    setData(prev => prev.map(d => 
      d.id === id ? { ...d, processed: true } : d
    ))
    showSnackbar(`已将 "${item.name}" 标记为已处理`, 'success')
    
    // 更新选中项
    if (selectedItem && selectedItem.id === id) {
      setSelectedItem(prev => prev ? { ...prev, processed: true } : null)
    }
  }, [data, selectedItem, showSnackbar])

  // 归档
  const handleArchive = useCallback((id) => {
    const item = data.find(d => d.id === id)
    if (!item) return
    
    setConfirmDialog({
      open: true,
      title: '确认归档',
      message: `确定要归档用户 "${item.name}" 吗？归档后该用户数据将被标记为已归档，但不会被删除。`,
      confirmText: '确认归档',
      confirmColor: 'info',
      onConfirm: () => {
        setData(prev => prev.map(d => 
          d.id === id ? { ...d, archived: true } : d
        ))
        showSnackbar(`已归档 "${item.name}"`, 'success')
        setConfirmDialog(prev => ({ ...prev, open: false }))
        
        // 更新选中项
        if (selectedItem && selectedItem.id === id) {
          setSelectedItem(prev => prev ? { ...prev, archived: true } : null)
        }
      }
    })
  }, [data, selectedItem, showSnackbar])

  // 删除
  const handleDelete = useCallback((id) => {
    const item = data.find(d => d.id === id)
    if (!item) return
    
    setConfirmDialog({
      open: true,
      title: '确认删除',
      message: `确定要删除用户 "${item.name}" 吗？此操作不可撤销，删除后数据将永久丢失。`,
      confirmText: '确认删除',
      confirmColor: 'error',
      onConfirm: () => {
        setStatus(STATUS.LOADING)
        
        setTimeout(() => {
          const newData = data.filter(d => d.id !== id)
          setData(newData)
          
          if (newData.length === 0) {
            setStatus(STATUS.EMPTY)
          } else if (filteredData.length === 0 && activeFilterCount > 0) {
            setStatus(STATUS.FILTER_EMPTY)
          } else {
            setStatus(STATUS.SUCCESS)
          }
          
          showSnackbar(`已成功删除用户：${item.name}`, 'success')
          setConfirmDialog(prev => ({ ...prev, open: false }))
          
          // 如果正在查看该用户的详情，关闭详情
          if (selectedItem && selectedItem.id === id) {
            handleCloseDetail()
          }
        }, 600)
      }
    })
  }, [data, filteredData, activeFilterCount, selectedItem, handleCloseDetail, showSnackbar])

  // 渲染内容
  const renderContent = () => {
    // 检查筛选后的数据状态
    if (status === STATUS.LOADING) {
      return <TableSkeleton />
    }
    
    if (status === STATUS.ERROR) {
      return <ErrorState error={errorType} onRetry={fetchData} />
    }
    
    if (status === STATUS.EMPTY) {
      return <EmptyState 
        onRefresh={fetchData} 
        title='暂无数据'
        message='当前没有任何用户数据。您可以添加新用户或刷新页面重新加载数据。'
        showAddButton
      />
    }
    
    if (activeFilterCount > 0 && filteredData.length === 0) {
      return <FilterEmptyState 
        onClearFilters={handleClearFilters}
        filters={currentFilters}
      />
    }
    
    return (
      <SuccessState
        data={filteredData}
        onViewDetail={handleViewDetail}
        onStatusChange={handleStatusChange}
        onMarkProcessed={handleMarkProcessed}
        onArchive={handleArchive}
        onDelete={handleDelete}
        selectedId={selectedItem?.id}
      />
    )
  }

  // 统计信息
  const stats = useMemo(() => ({
    total: data.length,
    active: data.filter(d => d.status === 'active').length,
    pending: data.filter(d => d.status === 'pending').length,
    inactive: data.filter(d => d.status === 'inactive').length,
    processed: data.filter(d => d.processed).length,
    archived: data.filter(d => d.archived).length,
    filtered: filteredData.length
  }), [data, filteredData])

  return (
    <>
      {/* 统计卡片 */}
      <Grid container spacing={3} className='mb-6'>
        <Grid item xs={6} sm={3}>
          <Card>
            <CardContent className='flex items-center justify-between'>
              <div>
                <Typography variant='body2' color='text.secondary'>总用户数</Typography>
                <Typography variant='h5' className='font-bold'>{stats.total}</Typography>
              </div>
              <Box className='p-3 bg-primaryLight rounded-lg'>
                <i className='ri-user-3-line text-2xl text-primary' />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card>
            <CardContent className='flex items-center justify-between'>
              <div>
                <Typography variant='body2' color='text.secondary'>活跃用户</Typography>
                <Typography variant='h5' className='font-bold text-success'>{stats.active}</Typography>
              </div>
              <Box className='p-3 bg-successLight rounded-lg'>
                <i className='ri-checkbox-circle-line text-2xl text-success' />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card>
            <CardContent className='flex items-center justify-between'>
              <div>
                <Typography variant='body2' color='text.secondary'>待处理</Typography>
                <Typography variant='h5' className='font-bold text-warning'>{stats.pending}</Typography>
              </div>
              <Box className='p-3 bg-warningLight rounded-lg'>
                <i className='ri-time-line text-2xl text-warning' />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Card>
            <CardContent className='flex items-center justify-between'>
              <div>
                <Typography variant='body2' color='text.secondary'>已处理</Typography>
                <Typography variant='h5' className='font-bold text-info'>{stats.processed}</Typography>
              </div>
              <Box className='p-3 bg-infoLight rounded-lg'>
                <i className='ri-check-double-line text-2xl text-info' />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 主表格卡片 */}
      <Card>
        <CardHeader
          title={
            <Box className='flex items-center gap-2'>
              <Typography variant='h6' className='font-medium'>
                用户管理
              </Typography>
              {activeFilterCount > 0 && (
                <Chip 
                  label={`筛选结果: ${stats.filtered} 条`} 
                  size='small' 
                  color='primary' 
                  variant='outlined'
                />
              )}
            </Box>
          }
          subheader={
            <Typography variant='body2' color='text.secondary'>
              管理系统用户，支持筛选、搜索、状态切换和归档操作
            </Typography>
          }
        />
        
        <Divider />
        
        {/* 筛选栏 */}
        <FilterBar
          searchText={searchText}
          onSearchChange={setSearchText}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          roleFilter={roleFilter}
          onRoleFilterChange={setRoleFilter}
          departmentFilter={departmentFilter}
          onDepartmentFilterChange={setDepartmentFilter}
          onClearFilters={handleClearFilters}
          hasActiveFilters={activeFilterCount > 0}
          filterCount={activeFilterCount}
        />
        
        <Divider />
        
        {/* 数据内容 */}
        {renderContent()}
      </Card>
      
      {/* 详情抽屉 */}
      <DetailDrawer
        open={detailOpen}
        onClose={handleCloseDetail}
        data={selectedItem}
        onStatusChange={handleStatusChange}
        onMarkProcessed={handleMarkProcessed}
        onArchive={handleArchive}
        onDelete={handleDelete}
      />
      
      {/* 确认对话框 */}
      <ConfirmDialog
        open={confirmDialog.open}
        title={confirmDialog.title}
        message={confirmDialog.message}
        confirmText={confirmDialog.confirmText}
        confirmColor={confirmDialog.confirmColor}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog(prev => ({ ...prev, open: false }))}
      />
      
      {/* 提示框 */}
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
            <i className={`ri-${
              snackbar.severity === 'success' ? 'check' : 
              snackbar.severity === 'error' ? 'close' : 
              snackbar.severity === 'warning' ? 'alert' : 
              'information'
            }-circle-line`} />
            {snackbar.message}
          </Box>
        </Alert>
      </Snackbar>
    </>
  )
}

export default Table
