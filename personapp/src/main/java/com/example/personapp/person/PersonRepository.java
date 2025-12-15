package com.example.personapp.person;

import org.springframework.data.jpa.repository.JpaRepository;

// Java
public interface PersonRepository extends JpaRepository<Person, Long> {
}
