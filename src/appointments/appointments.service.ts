import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment, AppointmentStatus } from './entities/appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { PatientsService } from '../patients/patients.service';
import { DoctorsService } from '../doctors/doctors.service';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
    private patientsService: PatientsService,
    private doctorsService: DoctorsService,
  ) {}

  async create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment> {
    // Verify patient and doctor exist
    await this.patientsService.findOne(createAppointmentDto.patientId);
    await this.doctorsService.findOne(createAppointmentDto.doctorId);

    const appointment = this.appointmentsRepository.create({
      ...createAppointmentDto,
      appointmentDate: new Date(createAppointmentDto.appointmentDate),
      status: createAppointmentDto.status || AppointmentStatus.SCHEDULED,
    });

    return await this.appointmentsRepository.save(appointment);
  }

  async findAll(): Promise<Appointment[]> {
    return await this.appointmentsRepository.find({
      relations: ['patient', 'doctor'],
      order: { appointmentDate: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Appointment> {
    const appointment = await this.appointmentsRepository.findOne({
      where: { id },
      relations: ['patient', 'doctor'],
    });

    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }

    return appointment;
  }

  async update(
    id: number,
    updateAppointmentDto: UpdateAppointmentDto,
  ): Promise<Appointment> {
    const appointment = await this.findOne(id);

    if (updateAppointmentDto.patientId) {
      await this.patientsService.findOne(updateAppointmentDto.patientId);
    }

    if (updateAppointmentDto.doctorId) {
      await this.doctorsService.findOne(updateAppointmentDto.doctorId);
    }

    if (updateAppointmentDto.appointmentDate) {
      appointment.appointmentDate = new Date(
        updateAppointmentDto.appointmentDate,
      );
      delete updateAppointmentDto.appointmentDate;
    }

    Object.assign(appointment, updateAppointmentDto);
    return await this.appointmentsRepository.save(appointment);
  }

  async remove(id: number): Promise<void> {
    const appointment = await this.findOne(id);
    await this.appointmentsRepository.remove(appointment);
  }

  async findByPatient(patientId: number): Promise<Appointment[]> {
    await this.patientsService.findOne(patientId);
    return await this.appointmentsRepository.find({
      where: { patientId },
      relations: ['patient', 'doctor'],
      order: { appointmentDate: 'DESC' },
    });
  }

  async findByDoctor(doctorId: number): Promise<Appointment[]> {
    await this.doctorsService.findOne(doctorId);
    return await this.appointmentsRepository.find({
      where: { doctorId },
      relations: ['patient', 'doctor'],
      order: { appointmentDate: 'DESC' },
    });
  }
}

