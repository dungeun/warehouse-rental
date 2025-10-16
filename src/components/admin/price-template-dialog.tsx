'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileText } from 'lucide-react'

export interface PriceTemplate {
  id: string
  code: string
  name: string
  size: string
  dimensions: string
  type: 'INDOOR' | 'OUTDOOR'
  boxCapacity: number
  recommendedPrice: number
  features: string[]
  useCases: string[]
  badge?: string | null
  isActive: boolean
  displayOrder: number
}

interface PriceTemplateDialogProps {
  onSelectTemplate?: (template: PriceTemplate) => void
}

export function PriceTemplateDialog({ onSelectTemplate }: PriceTemplateDialogProps) {
  const [open, setOpen] = useState(false)
  const [templates, setTemplates] = useState<PriceTemplate[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (open) {
      fetchTemplates()
    }
  }, [open])

  const fetchTemplates = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/admin/price-templates')
      if (response.ok) {
        const data = await response.json()
        setTemplates(data)
      }
    } catch (error) {
      console.error('Failed to fetch price templates:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const indoorTemplates = templates.filter(t => t.type === 'INDOOR')
  const outdoorTemplates = templates.filter(t => t.type === 'OUTDOOR')

  const handleSelectTemplate = async (template: PriceTemplate) => {
    console.log('Template selected:', template)
    console.log('onSelectTemplate exists:', !!onSelectTemplate)
    if (onSelectTemplate) {
      await onSelectTemplate(template)
      // Wait a bit to ensure state updates before closing
      setTimeout(() => {
        setOpen(false)
      }, 100)
    }
  }

  const TemplateCard = ({ template }: { template: PriceTemplate }) => (
    <Card
      className={`border-2 transition-all ${onSelectTemplate ? 'cursor-pointer hover:border-primary hover:shadow-lg hover:scale-105' : ''}`}
      onClick={() => handleSelectTemplate(template)}
    >
      <CardContent className="p-3">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline" className="text-xs px-1.5 py-0.5">{template.code}</Badge>
          {template.badge && (
            <Badge className="bg-green-100 text-green-700 text-xs">{template.badge}</Badge>
          )}
        </div>

        <div className="mb-2">
          <div className="text-lg font-bold text-primary">{template.size}</div>
          <div className="text-xs text-muted-foreground">{template.dimensions}</div>
        </div>

        <div className="mb-2 p-1.5 bg-primary/5 rounded border border-primary/20">
          <p className="text-sm font-bold text-primary">
            {template.recommendedPrice.toLocaleString()}원/월
          </p>
        </div>

        <div className="text-xs text-muted-foreground">
          박스 {template.boxCapacity}개 • {template.features.slice(0, 2).join(' • ')}
        </div>
      </CardContent>
    </Card>
  )

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <FileText className="mr-2 h-4 w-4" />
          표준 단가표
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>표준 단가표</DialogTitle>
          <DialogDescription>
            {onSelectTemplate
              ? '단가표를 선택하여 창고를 생성하세요. 필요시 가격을 수정할 수 있습니다.'
              : '다락방창고의 표준 단가표를 확인하세요.'
            }
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">단가표 불러오는 중...</p>
            </div>
          </div>
        ) : (
          <Tabs defaultValue="outdoor" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="indoor">
                실내형 ({indoorTemplates.length})
              </TabsTrigger>
              <TabsTrigger value="outdoor">
                실외형 ({outdoorTemplates.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="indoor" className="mt-4">
              <div className="grid grid-cols-3 gap-3">
                {indoorTemplates.map((template) => (
                  <TemplateCard key={template.id} template={template} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="outdoor" className="mt-4">
              <div className="grid grid-cols-3 gap-3">
                {outdoorTemplates.map((template) => (
                  <TemplateCard key={template.id} template={template} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  )
}
