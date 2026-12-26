package com.backend.repoPilot.common;


import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ApiResponse<T> {
    private boolean flag;
    private String message;
    private T data;
}