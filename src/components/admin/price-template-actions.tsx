'use client'

import { useState } from 'react'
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

export function AddPriceTemplateDialog() {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    size: '',
    dimensions: '',
    type: 'INDOOR',
    boxCapacity: '',
    recommendedPrice: '',
    features: '',
    useCases: '',
    badge: '',
    displayOrder: '0',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/admin/price-templates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          boxCapacity: parseInt(formData.boxCapacity),
          recommendedPrice: parseInt(formData.recommendedPrice),
          displayOrder: parseInt(formData.displayOrder),
          features: formData.features
            .split(',')
            .map((f) => f.trim())
            .filter((f) => f),
          useCases: formData.useCases
            .split('\n')
            .map((u) => u.trim())
            .filter((u) => u),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '단가표 생성에 실패했습니다')
      }

      toast({
        title: '성공',
        description: '단가표가 생성되었습니다',
      })

      setOpen(false)
      setFormData({
        code: '',
        name: '',
        size: '',
        dimensions: '',
        type: 'INDOOR',
        boxCapacity: '',
        recommendedPrice: '',
        features: '',
        useCases: '',
        badge: '',
        displayOrder: '0',
      })
      router.refresh()
    } catch (error) {
      toast({
        title: '오류',
        description:
          error instanceof Error ? error.message : '단가표 생성 중 오류가 발생했습니다',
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
          새 단가표 추가
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>새 단가표 추가</DialogTitle>
            <DialogDescription>
              새로운 표준 단가표를 추가하세요
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="code">코드 *</Label>
                <Input
                  id="code"
                  placeholder="예: A20"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="name">이름 *</Label>
                <Input
                  id="name"
                  placeholder="예: A20 (하프형)"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="size">크기 *</Label>
                <Input
                  id="size"
                  placeholder="예: 0.4평"
                  value={formData.size}
                  onChange={(e) =>
                    setFormData({ ...formData, size: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dimensions">실제 크기 *</Label>
                <Input
                  id="dimensions"
                  placeholder="예: 1.1 × 1.1 × 2.2m"
                  value={formData.dimensions}
                  onChange={(e) =>
                    setFormData({ ...formData, dimensions: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="type">타입 *</Label>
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
                <Label htmlFor="boxCapacity">박스 수용량 *</Label>
                <Input
                  id="boxCapacity"
                  type="number"
                  placeholder="예: 24"
                  value={formData.boxCapacity}
                  onChange={(e) =>
                    setFormData({ ...formData, boxCapacity: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="recommendedPrice">권장 단가 (원/월) *</Label>
                <Input
                  id="recommendedPrice"
                  type="number"
                  placeholder="예: 90000"
                  value={formData.recommendedPrice}
                  onChange={(e) =>
                    setFormData({ ...formData, recommendedPrice: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="badge">뱃지</Label>
                <Input
                  id="badge"
                  placeholder="예: 인기, 추천"
                  value={formData.badge}
                  onChange={(e) =>
                    setFormData({ ...formData, badge: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="features">특징 (쉼표로 구분) *</Label>
              <Input
                id="features"
                placeholder="예: 항온항습, 실내형, 24시간 출입"
                value={formData.features}
                onChange={(e) =>
                  setFormData({ ...formData, features: e.target.value })
                }
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="useCases">용도 (줄바꿈으로 구분) *</Label>
              <Textarea
                id="useCases"
                placeholder="자전거, 식탁(2인), 퀸 매트리스&#10;소형냉장고(폭 90cm 이하)&#10;원룸 이삿짐, 스몰비즈니스 창고"
                value={formData.useCases}
                onChange={(e) =>
                  setFormData({ ...formData, useCases: e.target.value })
                }
                rows={4}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="displayOrder">표시 순서</Label>
              <Input
                id="displayOrder"
                type="number"
                placeholder="0"
                value={formData.displayOrder}
                onChange={(e) =>
                  setFormData({ ...formData, displayOrder: e.target.value })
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
              {isLoading ? '생성 중...' : '생성'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

interface PriceTemplate {
  id: string
  code: string
  name: string
  size: string
  dimensions: string
  type: string
  boxCapacity: number
  recommendedPrice: number
  features: string[]
  useCases: string[]
  badge: string | null
  displayOrder: number
}

export function EditPriceTemplateDialog({ template }: { template: PriceTemplate }) {
  const router = useRouter()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    code: template.code,
    name: template.name,
    size: template.size,
    dimensions: template.dimensions,
    type: template.type,
    boxCapacity: template.boxCapacity.toString(),
    recommendedPrice: template.recommendedPrice.toString(),
    features: template.features.join(', '),
    useCases: template.useCases.join('\n'),
    badge: template.badge || '',
    displayOrder: template.displayOrder.toString(),
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch(`/api/admin/price-templates/${template.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          boxCapacity: parseInt(formData.boxCapacity),
          recommendedPrice: parseInt(formData.recommendedPrice),
          displayOrder: parseInt(formData.displayOrder),
          features: formData.features
            .split(',')
            .map((f) => f.trim())
            .filter((f) => f),
          useCases: formData.useCases
            .split('\n')
            .map((u) => u.trim())
            .filter((u) => u),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '단가표 수정에 실패했습니다')
      }

      toast({
        title: '성공',
        description: '단가표가 수정되었습니다',
      })

      setOpen(false)
      router.refresh()
    } catch (error) {
      toast({
        title: '오류',
        description:
          error instanceof Error ? error.message : '단가표 수정 중 오류가 발생했습니다',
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
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>단가표 수정</DialogTitle>
            <DialogDescription>
              표준 단가표 정보를 수정하세요
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-code">코드 *</Label>
                <Input
                  id="edit-code"
                  placeholder="예: A20"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-name">이름 *</Label>
                <Input
                  id="edit-name"
                  placeholder="예: A20 (하프형)"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-size">크기 *</Label>
                <Input
                  id="edit-size"
                  placeholder="예: 0.4평"
                  value={formData.size}
                  onChange={(e) =>
                    setFormData({ ...formData, size: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-dimensions">실제 크기 *</Label>
                <Input
                  id="edit-dimensions"
                  placeholder="예: 1.1 × 1.1 × 2.2m"
                  value={formData.dimensions}
                  onChange={(e) =>
                    setFormData({ ...formData, dimensions: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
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
                <Label htmlFor="edit-boxCapacity">박스 수용량 *</Label>
                <Input
                  id="edit-boxCapacity"
                  type="number"
                  placeholder="예: 24"
                  value={formData.boxCapacity}
                  onChange={(e) =>
                    setFormData({ ...formData, boxCapacity: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-recommendedPrice">권장 단가 (원/월) *</Label>
                <Input
                  id="edit-recommendedPrice"
                  type="number"
                  placeholder="예: 90000"
                  value={formData.recommendedPrice}
                  onChange={(e) =>
                    setFormData({ ...formData, recommendedPrice: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-badge">뱃지</Label>
                <Input
                  id="edit-badge"
                  placeholder="예: 인기, 추천"
                  value={formData.badge}
                  onChange={(e) =>
                    setFormData({ ...formData, badge: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="edit-features">특징 (쉼표로 구분) *</Label>
              <Input
                id="edit-features"
                placeholder="예: 항온항습, 실내형, 24시간 출입"
                value={formData.features}
                onChange={(e) =>
                  setFormData({ ...formData, features: e.target.value })
                }
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="edit-useCases">용도 (줄바꿈으로 구분) *</Label>
              <Textarea
                id="edit-useCases"
                placeholder="자전거, 식탁(2인), 퀸 매트리스&#10;소형냉장고(폭 90cm 이하)&#10;원룸 이삿짐, 스몰비즈니스 창고"
                value={formData.useCases}
                onChange={(e) =>
                  setFormData({ ...formData, useCases: e.target.value })
                }
                rows={4}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="edit-displayOrder">표시 순서</Label>
              <Input
                id="edit-displayOrder"
                type="number"
                placeholder="0"
                value={formData.displayOrder}
                onChange={(e) =>
                  setFormData({ ...formData, displayOrder: e.target.value })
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

export function DeletePriceTemplateButton({ templateId, templateName }: { templateId: string; templateName: string }) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleDelete = async () => {
    setIsLoading(true)

    try {
      const response = await fetch(`/api/admin/price-templates/${templateId}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '단가표 삭제에 실패했습니다')
      }

      toast({
        title: '성공',
        description: '단가표가 삭제되었습니다',
      })

      router.refresh()
    } catch (error) {
      toast({
        title: '오류',
        description:
          error instanceof Error ? error.message : '단가표 삭제 중 오류가 발생했습니다',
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
            <span className="font-medium">{templateName}</span>을(를) 삭제하려고 합니다.
            <br />
            이 작업은 되돌릴 수 없습니다.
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
