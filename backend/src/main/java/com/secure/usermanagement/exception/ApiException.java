package com.secure.usermanagement.exception;

public class ApiException extends RuntimeException {

    public ApiException(String message) {
        super(message);
    }
}
