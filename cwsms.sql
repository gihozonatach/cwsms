CREATE DATABASE IF NOT EXISTS CWSMS;
USE CWSMS;

CREATE TABLE IF NOT EXISTS Car (
    PlateNumber VARCHAR(20) PRIMARY KEY,
    CarType VARCHAR(50) NOT NULL,
    CarSize VARCHAR(50) NOT NULL,
    DriverName VARCHAR(100) NOT NULL,
    PhoneNumber VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS Package (
    PackageNumber INT PRIMARY KEY,
    PackageName VARCHAR(100) NOT NULL UNIQUE,
    PackageDescription TEXT,
    PackagePrice DECIMAL(10, 2) NOT NULL CHECK (PackagePrice >= 0)
);

CREATE TABLE IF NOT EXISTS ServicePackage (
    RecordNumber INT AUTO_INCREMENT PRIMARY KEY,
    PlateNumber VARCHAR(20) NOT NULL,
    PackageNumber INT NOT NULL,
    ServiceDate DATE NOT NULL,
    CONSTRAINT fk_service_car FOREIGN KEY (PlateNumber)
        REFERENCES Car(PlateNumber)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT fk_service_package FOREIGN KEY (PackageNumber)
        REFERENCES Package(PackageNumber)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS Payment (
    PaymentNumber INT AUTO_INCREMENT PRIMARY KEY,
    RecordNumber INT NOT NULL,
    AmountPaid DECIMAL(10, 2) NOT NULL CHECK (AmountPaid >= 0),
    PaymentDate DATE NOT NULL,
    CONSTRAINT fk_payment_service_record FOREIGN KEY (RecordNumber)
        REFERENCES ServicePackage(RecordNumber)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

INSERT INTO Package (PackageNumber, PackageName, PackageDescription, PackagePrice)
VALUES
    (1, 'Basic Wash', 'Exterior wash and dry', 5000),
    (2, 'Classic Wash', 'Exterior and interior cleaning', 10000),
    (3, 'Premium Wash', 'Full detailing with wax protection', 20000)
ON DUPLICATE KEY UPDATE
    PackageName = VALUES(PackageName),
    PackageDescription = VALUES(PackageDescription),
    PackagePrice = VALUES(PackagePrice);
