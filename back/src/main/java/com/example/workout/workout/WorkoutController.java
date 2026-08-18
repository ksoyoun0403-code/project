package com.example.workout.workout;

import java.math.BigDecimal;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/workouts")
public class WorkoutController {

    private final WorkoutRepository workoutRepository;

    public WorkoutController(WorkoutRepository workoutRepository) {
        this.workoutRepository = workoutRepository;
    }

    @PostMapping
    public ResponseEntity<Workout> createWorkout(@RequestBody Workout workout) {
        validate(workout);
        workout.setExerciseName(workout.getExerciseName().trim());

        Workout savedWorkout = workoutRepository.save(workout);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedWorkout);
    }

    private void validate(Workout workout) {
        String exerciseName = workout.getExerciseName();

        if (exerciseName == null || exerciseName.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "운동명은 필수입니다.");
        }

        if (exerciseName.trim().length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "운동명은 100자 이하여야 합니다.");
        }

        BigDecimal weight = workout.getWeight();
        if (weight == null || weight.signum() < 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "중량은 0 이상이어야 합니다.");
        }

        if (workout.getReps() == null || workout.getReps() < 1) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "횟수는 1 이상이어야 합니다.");
        }

        if (workout.getSets() == null || workout.getSets() < 1) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "세트는 1 이상이어야 합니다.");
        }
    }
}
