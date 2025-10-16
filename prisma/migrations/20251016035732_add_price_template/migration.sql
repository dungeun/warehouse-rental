-- CreateTable
CREATE TABLE "PriceTemplate" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "size" TEXT NOT NULL,
    "dimensions" TEXT NOT NULL,
    "type" "StorageType" NOT NULL,
    "boxCapacity" INTEGER NOT NULL,
    "recommendedPrice" INTEGER NOT NULL,
    "features" TEXT[],
    "useCases" TEXT[],
    "badge" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PriceTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PriceTemplate_code_key" ON "PriceTemplate"("code");

-- CreateIndex
CREATE INDEX "PriceTemplate_type_idx" ON "PriceTemplate"("type");

-- CreateIndex
CREATE INDEX "PriceTemplate_isActive_idx" ON "PriceTemplate"("isActive");
