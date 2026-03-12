package com.banking.service;


import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.banking.entity.AuditLog;
import com.banking.repository.AuditLogRepository;

@Service
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public AuditLogService(AuditLogRepository auditLogRepository){
        this.auditLogRepository = auditLogRepository;
    }

    public void log(String action, String username, String details){

        AuditLog log = new AuditLog();

        log.setAction(action);
        log.setUsername(username);
        log.setDetails(details);
        log.setTimestamp(LocalDateTime.now());

        auditLogRepository.save(log);
    }
}