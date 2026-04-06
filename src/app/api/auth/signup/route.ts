import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      email, 
      password, 
      firstName, 
      lastName, 
      username,
      dateOfBirth,
      gender,
      maritalStatus,
      phone,
      departmentIds, // Array of sub-department IDs
      profileImage
    } = body;

    // Basic validation
    if (!email || !password || !firstName || !lastName || !username) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Check if user exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { username: username || undefined }
        ]
      }
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email or username already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create user and associations in a transaction
    const newUser = await prisma.$transaction(async (tx) => {
      // 0. Check if this is the first user
      const userCount = await tx.user.count();
      const role: Role = userCount === 0 ? Role.ADMIN : Role.MEMBER;

      // 1. Create User
      const user = await tx.user.create({
        data: {
          email,
          passwordHash,
          firstName,
          lastName,
          username,
          phone,
          dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
          gender,
          maritalStatus,
          profilePicture: profileImage,
          role,
          isActive: true,
        }
      });

      // 2. Handle Department & Sub-department associations
      if (departmentIds && Array.isArray(departmentIds) && departmentIds.length > 0) {
        const subDeptIds = departmentIds.map(id => Number(id));
        
        // Fetch sub-departments to get their parent department IDs
        const subDepts = await tx.subDepartment.findMany({
          where: { id: { in: subDeptIds } },
          select: { id: true, departmentId: true }
        });

        // Unique parent department IDs for association
        const parentDeptIds = Array.from(new Set(subDepts.map(sd => sd.departmentId)));

        // Create UserDepartment entries
        if (parentDeptIds.length > 0) {
          await tx.userDepartment.createMany({
            data: parentDeptIds.map(deptId => ({
              userId: user.id,
              departmentId: deptId
            })),
            skipDuplicates: true
          });
        }

        // Create UserSubDepartment entries
        if (subDeptIds.length > 0) {
          await tx.userSubDepartment.createMany({
            data: subDeptIds.map(subDeptId => ({
              userId: user.id,
              subDepartmentId: subDeptId
            })),
            skipDuplicates: true
          });
        }
      }

      return user;
    });

    return NextResponse.json({
      message: 'Registration successful',
      user: {
        id: newUser.id,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        role: newUser.role
      }
    });

  } catch (error: unknown) {
    console.error('Signup error:', error);
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
