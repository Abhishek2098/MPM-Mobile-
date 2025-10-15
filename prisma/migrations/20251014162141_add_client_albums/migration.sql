-- CreateTable
CREATE TABLE "ClientAlbum" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "driveFolderId" TEXT NOT NULL,
    "coverFileId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ClientAlbumShare" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "albumId" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "password" TEXT,
    "expiresAt" DATETIME,
    "canDownload" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ClientAlbumShare_albumId_fkey" FOREIGN KEY ("albumId") REFERENCES "ClientAlbum" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "ClientAlbum_driveFolderId_key" ON "ClientAlbum"("driveFolderId");

-- CreateIndex
CREATE UNIQUE INDEX "ClientAlbumShare_token_key" ON "ClientAlbumShare"("token");
