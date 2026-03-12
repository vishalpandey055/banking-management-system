package com.banking.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.banking.entity.AuditLog;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {


}