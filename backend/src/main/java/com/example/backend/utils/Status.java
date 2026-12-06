package com.example.backend.utils;

import com.fasterxml.jackson.annotation.JsonValue;

public enum Status {
    OPEN("open"),
    DONE("done");

    private final String value;

    Status(String value) { this.value = value; }

    @JsonValue
    public String getValue() { return value; }
}
