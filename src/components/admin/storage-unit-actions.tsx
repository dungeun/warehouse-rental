'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { PriceTemplateDialog, type PriceTemplate } from './price-template-dialog'

export function AddStorageUnitDialog() {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [existingUnitsCount, setExistingUnitsCount] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    size: '',
    type: 'OUTDOOR',
    description: '',
    features: '',
    pricePerMonth: '',
  })

  // formData 변경 감지
  useEffect(() => {
    console.log('=== FormData Updated ===')
    console.log('Current formData:', JSON.stringify(formData, null, 2))
  }, [formData])

  // 템플릿 선택 핸들러
  const handleTemplateSelect = async (template: PriceTemplate) => {
    console.log('=== Template Selection Started ===')
    console.log('Template code:', template.code)
    console.log('Template size:', template.size)
    console.log('Template type:', template.type)
    console.log('Template price:', template.recommendedPrice)

    // 기존 창고 개수 조회
    try {
      const response = await fetch('/api/admin/storage-units')
      if (response.ok) {
        const units = await response.json()
        const nextNumber = units.length + 1
        console.log('Current units count:', units.length)
        console.log('Next number:', nextNumber)

        const newFormData = {
          name: `${template.size} #${nextNumber}`,
          size: template.size,
          type: template.type,
          description: `${template.dimensions} | 우체국 5호 박스 ${template.boxCapacity}개 수용\n\n${template.useCases.join('\n')}`,
          features: template.features.join(', '),
          pricePerMonth: template.recommendedPrice.toString(),
        }
        console.log('New form data:', JSON.stringify(newFormData, null, 2))
        setFormData(newFormData)
        console.log('Form data set successfully')
      }
    } catch (error) {
      console.error('Error fetching units:', error)
      // 조회 실패 시 기본 템플릿 적용
      const fallbackFormData = {
        name: template.name,
        size: template.size,
        type: template.type,
        description: `${template.dimensions} | 우체국 5호 박스 ${template.boxCapacity}개 수용\n\n${template.useCases.join('\n')}`,
        features: template.features.join(', '),
        pricePerMonth: template.recommendedPrice.toString(),
      }
      console.log('Fallback form data:', JSON.stringify(fallbackFormData, null, 2))
      setFormData(fallbackFormData)
    }

    toast({
      title: '템플릿 적용됨',
      description: `${template.name} 템플릿이 적용되었습니다.`,
    })
    console.log('=== Template Selection Completed ===')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/admin/storage-units', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          features: formData.features
            .split(',')
            .map((f) => f.trim())
            .filter((f) => f),
          pricePerMonth: parseInt(formData.pricePerMonth),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '창고 유닛 생성에 실패했습니다')
      }

      toast({
        title: '성공',
        description: '창고 유닛이 생성되었습니다',
      })

      // 폼 초기화
      setFormData({
        name: '',
        size: '',
        type: 'OUTDOOR',
        description: '',
        features: '',
        pricePerMonth: '',
      })
      setOpen(false)
      router.refresh()
    } catch (error) {
      toast({
        title: '오류',
        description:
          error instanceof Error ? error.message : '창고 유닛 생성 중 오류가 발생했습니다',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <svg
            className="mr-2 h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          새 창고 추가
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>새 창고 유닛 추가</DialogTitle>
            <DialogDescription>
              새로운 창고 유닛의 정보를 입력하세요
            </DialogDescription>
          </DialogHeader>

          {/* 템플릿 선택 버튼 */}
          <div className="pt-4 border-b pb-4">
            <PriceTemplateDialog onSelectTemplate={handleTemplateSelect} />
            <p className="text-xs text-muted-foreground mt-2">
              표준 단가표에서 선택하거나 직접 입력하세요
            </p>
          </div>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">창고 이름 *</Label>
              <Input
                id="name"
                placeholder="단가표를 선택하면 자동으로 생성됩니다"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                readOnly
                className="bg-muted cursor-not-allowed"
              />
              <p className="text-xs text-muted-foreground">
                단가표 선택 시 자동으로 번호가 부여됩니다 (예: 1평 #1)
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="size">크기 *</Label>
              <Input
                id="size"
                placeholder="단가표 선택 필요"
                value={formData.size}
                readOnly
                required
                className="bg-muted cursor-not-allowed"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="type">타입 *</Label>
              <Input
                id="type"
                placeholder="단가표 선택 필요"
                value={formData.type === 'INDOOR' ? '실내형' : formData.type === 'OUTDOOR' ? '실외형' : ''}
                readOnly
                required
                className="bg-muted cursor-not-allowed"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pricePerMonth">월 임대료 (원) *</Label>
              <Input
                id="pricePerMonth"
                type="number"
                placeholder="단가표 선택 필요"
                value={formData.pricePerMonth}
                readOnly
                required
                className="bg-muted cursor-not-allowed"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="features">특징</Label>
              <Input
                id="features"
                placeholder="단가표 선택 필요"
                value={formData.features}
                readOnly
                className="bg-muted cursor-not-allowed"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">설명</Label>
              <Textarea
                id="description"
                placeholder="단가표 선택 필요"
                value={formData.description}
                readOnly
                className="bg-muted cursor-not-allowed"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              취소
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? '생성 중...' : '생성'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

interface StorageUnit {
  id: string
  name: string
  size: string
  type: string
  description: string | null
  features: string[]
  pricePerMonth: number
}

export function EditStorageUnitDialog({ unit }: { unit: StorageUnit }) {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: unit.name,
    size: unit.size,
    type: unit.type,
    description: unit.description || '',
    features: unit.features.join(', '),
    pricePerMonth: unit.pricePerMonth.toString(),
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch(`/api/admin/storage-units/${unit.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          features: formData.features
            .split(',')
            .map((f) => f.trim())
            .filter((f) => f),
          pricePerMonth: parseInt(formData.pricePerMonth),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '창고 유닛 수정에 실패했습니다')
      }

      toast({
        title: '성공',
        description: '창고 유닛이 수정되었습니다',
      })

      setOpen(false)
      router.refresh()
    } catch (error) {
      toast({
        title: '오류',
        description:
          error instanceof Error ? error.message : '창고 유닛 수정 중 오류가 발생했습니다',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          수정
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>창고 유닛 수정</DialogTitle>
            <DialogDescription>
              창고 유닛 정보를 수정하세요
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">창고 이름 *</Label>
              <Input
                id="edit-name"
                placeholder="예: 소형 보관함 (1평)"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-size">크기 *</Label>
              <Input
                id="edit-size"
                placeholder="예: 1평"
                value={formData.size}
                onChange={(e) =>
                  setFormData({ ...formData, size: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-type">타입 *</Label>
              <Select
                value={formData.type}
                onValueChange={(value) =>
                  setFormData({ ...formData, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="INDOOR">실내형</SelectItem>
                  <SelectItem value="OUTDOOR">실외형</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-pricePerMonth">월 임대료 (원) *</Label>
              <Input
                id="edit-pricePerMonth"
                type="number"
                placeholder="예: 100000"
                value={formData.pricePerMonth}
                onChange={(e) =>
                  setFormData({ ...formData, pricePerMonth: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-features">특징 (쉼표로 구분)</Label>
              <Input
                id="edit-features"
                placeholder="예: 항온항습, 24시간 출입, CCTV"
                value={formData.features}
                onChange={(e) =>
                  setFormData({ ...formData, features: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">설명</Label>
              <Textarea
                id="edit-description"
                placeholder="창고에 대한 설명을 입력하세요"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              취소
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? '수정 중...' : '수정'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function DeleteStorageUnitButton({ unitId, unitName }: { unitId: string; unitName: string }) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleDelete = async () => {
    setIsLoading(true)

    try {
      const response = await fetch(`/api/admin/storage-units/${unitId}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '창고 유닛 삭제에 실패했습니다')
      }

      toast({
        title: '성공',
        description: '창고 유닛이 삭제되었습니다',
      })

      router.refresh()
    } catch (error) {
      toast({
        title: '오류',
        description:
          error instanceof Error ? error.message : '창고 유닛 삭제 중 오류가 발생했습니다',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="sm">
          삭제
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>정말 삭제하시겠습니까?</AlertDialogTitle>
          <AlertDialogDescription>
            <span className="font-medium">{unitName}</span>을(를) 삭제하려고 합니다.
            <br />
            이 작업은 되돌릴 수 없습니다.
            <br />
            <br />
            활성 예약이 있는 창고는 삭제할 수 없습니다.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isLoading ? '삭제 중...' : '삭제'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
