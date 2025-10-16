import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { prisma } from '@/lib/prisma'
import { AddStorageUnitDialog, EditStorageUnitDialog, DeleteStorageUnitButton } from '@/components/admin/storage-unit-actions'
import { PriceTemplateDialog } from '@/components/admin/price-template-dialog'
import { AddPriceTemplateDialog, EditPriceTemplateDialog, DeletePriceTemplateButton } from '@/components/admin/price-template-actions'

// Force dynamic rendering - don't statically generate this page
export const dynamic = 'force-dynamic'

export default async function StorageUnitsManagement() {
  // 실제 데이터 가져오기
  const units = await prisma.storageUnit.findMany({
    include: {
      reservations: {
        where: {
          status: {
            in: ['PENDING', 'CONFIRMED'],
          },
          endDate: {
            gte: new Date(),
          },
        },
        include: {
          user: true,
        },
        orderBy: {
          startDate: 'desc',
        },
        take: 1,
      },
    },
  })

  // 단가표 데이터 가져오기
  const priceTemplates = await prisma.priceTemplate.findMany({
    where: {
      isActive: true,
    },
    orderBy: [
      { type: 'asc' },
      { displayOrder: 'asc' },
    ],
  })

  const getStatusBadge = (isAvailable: boolean) => {
    return isAvailable ? (
      <Badge className="bg-green-500">사용 가능</Badge>
    ) : (
      <Badge variant="secondary">사용중</Badge>
    )
  }

  const getTypeBadge = (type: string) => {
    return type === 'INDOOR' ? (
      <Badge variant="outline" className="bg-blue-100 text-blue-700">실내형</Badge>
    ) : (
      <Badge variant="outline" className="bg-green-100 text-green-700">실외형</Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">창고 관리</h1>
        <p className="text-muted-foreground">
          창고 유닛과 표준 단가표를 관리하세요
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="units" className="w-full">
        <TabsList>
          <TabsTrigger value="units">창고 목록 ({units.length})</TabsTrigger>
          <TabsTrigger value="templates">표준 단가표 ({priceTemplates.length})</TabsTrigger>
        </TabsList>

        {/* 창고 목록 탭 */}
        <TabsContent value="units" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              등록된 창고 유닛 목록입니다
            </p>
            <div className="flex gap-2">
              <PriceTemplateDialog />
              <AddStorageUnitDialog />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {units.map((unit) => {
              const currentReservation = unit.reservations[0]
              return (
                <Card key={unit.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{unit.name}</CardTitle>
                        <div className="mt-2 flex gap-2">
                          {getTypeBadge(unit.type)}
                          {getStatusBadge(unit.isAvailable)}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <EditStorageUnitDialog unit={unit} />
                        <DeleteStorageUnitButton unitId={unit.id} unitName={unit.name} />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">크기</span>
                        <span className="font-medium">{unit.size}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">월 임대료</span>
                        <span className="font-medium">
                          {unit.pricePerMonth.toLocaleString()}원
                        </span>
                      </div>
                      {currentReservation && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">현재 임차인</span>
                          <span className="font-medium">
                            {currentReservation.user.name || currentReservation.user.email}
                          </span>
                        </div>
                      )}
                      {unit.description && (
                        <div className="text-sm text-muted-foreground pt-2 border-t">
                          {unit.description}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        {/* 표준 단가표 탭 */}
        <TabsContent value="templates" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              창고 생성 시 사용될 표준 단가표입니다
            </p>
            <AddPriceTemplateDialog />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {priceTemplates.map((template) => (
              <Card key={template.id} className="border-2">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-sm">{template.code}</Badge>
                        {getTypeBadge(template.type)}
                        {template.badge && (
                          <Badge className="text-xs">{template.badge}</Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                    </div>
                    <div className="flex gap-2">
                      <EditPriceTemplateDialog template={template} />
                      <DeletePriceTemplateButton templateId={template.id} templateName={template.name} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">크기</span>
                      <span className="font-medium">{template.size}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">실제 크기</span>
                      <span className="font-medium text-xs">{template.dimensions}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">박스 수용</span>
                      <span className="font-medium">우체국 5호 {template.boxCapacity}개</span>
                    </div>
                    <div className="flex justify-between text-sm border-t pt-3">
                      <span className="text-muted-foreground">권장 단가</span>
                      <span className="font-bold text-primary">
                        {template.recommendedPrice.toLocaleString()}원/월
                      </span>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground mb-1">특징:</p>
                      <div className="flex flex-wrap gap-1">
                        {template.features.map((feature, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground mb-1">용도:</p>
                      <ul className="space-y-1 text-xs text-muted-foreground">
                        {template.useCases.slice(0, 2).map((useCase, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="mr-1">•</span>
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
